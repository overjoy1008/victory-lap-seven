import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { validateHandle } from "@/lib/auth/handles";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      handle?: string;
      fullName?: string;
    };
    const email = body.email?.trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
    }

    if (!body.password || body.password.length < 6) {
      return NextResponse.json({ message: "Password must be at least 6 characters." }, { status: 400 });
    }

    const validation = validateHandle(body.handle ?? "");

    if (!validation.ok) {
      return NextResponse.json({ message: validation.message }, { status: 400 });
    }

    const fullName = body.fullName?.trim();

    if (!fullName) {
      return NextResponse.json({ message: "Enter your full name." }, { status: 400 });
    }

    const adminAuth = getAdminAuth();
    const adminDb = getAdminDb();
    const user = await adminAuth.getUserByEmail(email);

    if (!user.email) {
      return NextResponse.json({ message: "User email is missing." }, { status: 400 });
    }

    if (!user.emailVerified) {
      return NextResponse.json({ message: "Verify your email first." }, { status: 403 });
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
        throw new Error("PROFILE_EXISTS");
      }

      transaction.set(handleRef, {
        uid: user.uid,
        email: user.email,
        createdAt: FieldValue.serverTimestamp(),
      });

      transaction.set(userRef, {
        uid: user.uid,
        fullName,
        handle: validation.handle,
        email: user.email,
        photoURL: "",
        emailVerified: true,
        tier: "Bronze",
        exp: 0,
        streak: 0,
        createdAt: userSnap.exists ? userSnap.get("createdAt") : FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
    });

    await adminAuth.updateUser(user.uid, { password: body.password });

    return NextResponse.json({
      ok: true,
      user: {
        uid: user.uid,
        fullName,
        handle: validation.handle,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("register-profile error:", error);

    if (error instanceof Error && error.message === "HANDLE_TAKEN") {
      return NextResponse.json({ message: "This ID is already taken." }, { status: 409 });
    }

    if (error instanceof Error && error.message === "PROFILE_EXISTS") {
      return NextResponse.json({ message: "This account is already registered." }, { status: 409 });
    }

    return NextResponse.json(
      { message: "Failed to create profile." },
      { status: 500 },
    );
  }
}
