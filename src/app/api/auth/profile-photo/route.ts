import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const authorization = request.headers.get("authorization") || "";
    const idToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

    if (!idToken) {
      return NextResponse.json({ message: "Authentication required." }, { status: 401 });
    }

    const body = (await request.json()) as { photoURL?: string };
    const photoURL = body.photoURL?.trim();

    if (!photoURL) {
      return NextResponse.json({ message: "Profile image URL is required." }, { status: 400 });
    }

    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userRef = getAdminDb().collection("users").doc(decodedToken.uid);

    await userRef.set(
      {
        photoURL,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    await adminAuth.updateUser(decodedToken.uid, { photoURL });

    return NextResponse.json({ ok: true, photoURL });
  } catch (error) {
    console.error("profile-photo error:", error);
    return NextResponse.json({ message: "Failed to update profile image." }, { status: 500 });
  }
}
