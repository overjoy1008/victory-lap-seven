import { NextResponse } from "next/server";
import { buildVerificationEmailHtml } from "@/lib/email/verificationEmail";
import { sendMail } from "@/lib/email/mailer";
import { getAdminAuth } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      idToken?: string;
      displayName?: string;
    };

    if (!body.idToken) {
      return NextResponse.json({ message: "Firebase ID token이 필요합니다." }, { status: 400 });
    }

    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(body.idToken);
    const user = await adminAuth.getUser(decodedToken.uid);

    if (!user.email) {
      return NextResponse.json({ message: "인증 메일을 보낼 이메일이 없습니다." }, { status: 400 });
    }

    if (user.emailVerified) {
      return NextResponse.json({ ok: true, alreadyVerified: true });
    }

    const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const link = await adminAuth.generateEmailVerificationLink(user.email, {
      url: `${appUrl}/login?verified=1`,
      handleCodeInApp: false,
    });

    await sendMail({
      to: user.email,
      subject: "[Victory Lap VII] Verify Your Lap",
      html: buildVerificationEmailHtml({
        displayName: body.displayName || user.displayName || undefined,
        link,
      }),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("send-verification error:", error);
    return NextResponse.json(
      { message: "이메일 인증 발송에 실패했습니다." },
      { status: 500 },
    );
  }
}
