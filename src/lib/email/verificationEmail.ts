type VerificationEmailOptions = {
  fullName?: string;
  link: string;
};

export function buildVerificationEmailHtml({ fullName, link }: VerificationEmailOptions) {
  const safeName = fullName?.trim() || "Runner";

  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Verify Your Lap</title>
  </head>
  <body style="margin:0;background:#000000;color:#ffffff;font-family:Arial,'Noto Sans KR',sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#000000;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;border:1px solid rgba(255,255,255,0.12);background:#1a1a1a;">
            <tr>
              <td style="padding:32px 28px 20px;">
                <div style="font-size:13px;letter-spacing:-0.03em;color:#cc0000;font-weight:900;text-transform:uppercase;">Victory Lap VII</div>
                <h1 style="margin:14px 0 0;font-size:42px;line-height:0.9;letter-spacing:-0.05em;color:#ffffff;text-transform:uppercase;font-weight:900;">VERIFY YOUR EMAIL</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 24px;">
                <div style="height:1px;background:rgba(255,255,255,0.12);"></div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 28px;">
                <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:rgba(255,255,255,0.82);">
                  ${safeName}님, Victory Lap VII 계정 초기화를 완료하려면 아래 버튼을 눌러 이메일을 인증하세요.
                </p>
                <p style="margin:0;font-size:13px;line-height:1.7;color:rgba(255,255,255,0.54);">
                  이 링크는 Firebase 인증 링크이며, 인증 후 앱으로 돌아와 INITIALIZE LAP을 완료하면 계정이 생성됩니다.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 34px;">
                <a href="${link}" style="display:inline-block;background:#cc0000;color:#ffffff;text-decoration:none;padding:15px 22px;font-size:18px;line-height:1;font-weight:900;letter-spacing:-0.03em;text-transform:uppercase;">
                  CONFIRM EMAIL
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
