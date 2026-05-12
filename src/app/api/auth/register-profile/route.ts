import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { validateHandle } from "@/lib/auth/handles";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      idToken?: string;
      handle?: string;
      displayName?: string;
    };

    if (!body.idToken) {
      return NextResponse.json({ message: "Firebase ID token이 필요합니다." }, { status: 400 });
    }

    const validation = validateHandle(body.handle ?? "");

    if (!validation.ok) {
      return NextResponse.json({ message: validation.message }, { status: 400 });
    }

    const displayName = body.displayName?.trim();

    if (!displayName) {
      return NextResponse.json({ message: "이름을 입력해주세요." }, { status: 400 });
    }

    const adminAuth = getAdminAuth();
    const adminDb = getAdminDb();
    const decodedToken = await adminAuth.verifyIdToken(body.idToken);
    const user = await adminAuth.getUser(decodedToken.uid);

    if (!user.email) {
      return NextResponse.json({ message: "사용자 이메일이 없습니다." }, { status: 400 });
    }

    if (!user.emailVerified) {
      return NextResponse.json({ message: "이메일 인증을 먼저 완료해주세요." }, { status: 403 });
    }

    const handleRef = adminDb.collection("handles").doc(validation.handle);
    const userRef = adminDb.collection("users").doc(user.uid);

    await adminDb.runTransaction(async (transaction) => {
      const [handleSnap, userSnap] = await Promise.all([
        transaction.get(handleRef),
        transaction.get(userRef),
      ]);

      if (handleSnap.exists && handleSnap.get("uid") !== user.uid) {
        throw new Error("HANDLE_TAKEN");
      }

      if (userSnap.exists) {
        const existingHandle = userSnap.get("handle");
        if (existingHandle && existingHandle !== validation.handle) {
          throw new Error("PROFILE_EXISTS");
        }
      }

      transaction.set(handleRef, {
        uid: user.uid,
        email: user.email,
        createdAt: FieldValue.serverTimestamp(),
      });

      transaction.set(userRef, {
        uid: user.uid,
        displayName,
        handle: validation.handle,
        email: user.email,
        emailVerified: true,
        tier: "Bronze",
        exp: 0,
        streak: 0,
        selectedPointerId: "overjoy",
        createdAt: userSnap.exists ? userSnap.get("createdAt") : FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
    });

    if (user.displayName !== displayName) {
      await adminAuth.updateUser(user.uid, { displayName });
    }

    return NextResponse.json({
      ok: true,
      user: {
        uid: user.uid,
        displayName,
        handle: validation.handle,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("register-profile error:", error);

    if (error instanceof Error && error.message === "HANDLE_TAKEN") {
      return NextResponse.json({ message: "이미 사용 중인 ID입니다." }, { status: 409 });
    }

    if (error instanceof Error && error.message === "PROFILE_EXISTS") {
      return NextResponse.json({ message: "이미 프로필이 생성된 계정입니다." }, { status: 409 });
    }

    return NextResponse.json(
      { message: "프로필 생성에 실패했습니다." },
      { status: 500 },
    );
  }
}
