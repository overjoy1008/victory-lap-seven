import { NextResponse } from "next/server";
import { buildVerificationEmailHtml } from "@/lib/email/verificationEmail";
import { sendMail } from "@/lib/email/mailer";
import { getAdminAuth, getAdminDb } from "@/lib/firebase/admin";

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
    const body = (await request.json()) as {
      email?: string;
      fullName?: string;
    };
    const email = body.email?.trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
    }

    const adminAuth = getAdminAuth();
    const adminDb = getAdminDb();
    let user;

    try {
      user = await adminAuth.getUserByEmail(email);
    } catch (error) {
      if (!isFirebaseUserNotFound(error)) {
        throw error;
      }

      user = await adminAuth.createUser({
        email,
        emailVerified: false,
      });
    }

    const existingProfile = await adminDb.collection("users").doc(user.uid).get();

    if (existingProfile.exists) {
      return NextResponse.json({ message: "This email is already taken." }, { status: 409 });
    }

    if (user.emailVerified) {
      return NextResponse.json({ ok: true, alreadyVerified: true });
    }

    const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const link = await adminAuth.generateEmailVerificationLink(email, {
      url: `${appUrl}/auth/verified`,
      handleCodeInApp: false,
    });

    await sendMail({
      to: user.email,
      subject: "[Victory Lap VII] Verify Your Lap",
      html: buildVerificationEmailHtml({
        fullName: body.fullName || undefined,
        link,
      }),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("send-verification error:", error);
    return NextResponse.json(
      { message: "Failed to send verification email." },
      { status: 500 },
    );
  }
}
