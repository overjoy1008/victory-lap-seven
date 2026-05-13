import { NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

export async function GET(request: Request) {
  try {
    const authorization = request.headers.get("authorization") || "";
    const idToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

    if (!idToken) {
      return NextResponse.json({ message: "Authentication required." }, { status: 401 });
    }

    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const userDoc = await getAdminDb().collection("users").doc(decodedToken.uid).get();

    if (!userDoc.exists) {
      return NextResponse.json({ message: "Profile not found." }, { status: 404 });
    }

    const data = userDoc.data() || {};

    return NextResponse.json({
      profile: {
        uid: decodedToken.uid,
        fullName: data.fullName || "Runner",
        handle: data.handle || "",
        email: data.email || "",
        photoURL: data.photoURL || "",
        tier: data.tier || "Bronze",
        exp: data.exp || 0,
        streak: data.streak || 0,
      },
    });
  } catch (error) {
    console.error("me error:", error);
    return NextResponse.json({ message: "Failed to load profile." }, { status: 500 });
  }
}
