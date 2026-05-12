import { NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";

function isFirebaseUserNotFound(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      String(error.code) === "auth/user-not-found"
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ verified: false, message: "Enter a valid email address." }, { status: 400 });
    }

    const user = await getAdminAuth().getUserByEmail(email);

    return NextResponse.json({
      verified: user.emailVerified,
      email,
    });
  } catch (error) {
    if (isFirebaseUserNotFound(error)) {
      return NextResponse.json({ verified: false });
    }

    console.error("check-email-verification error:", error);
    return NextResponse.json(
      { verified: false, message: "Failed to check email verification." },
      { status: 500 },
    );
  }
}
