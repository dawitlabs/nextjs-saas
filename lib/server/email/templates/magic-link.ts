export function magicLinkEmail({ url, appName }: { url: string; appName: string }): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sign in to ${appName}</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="480" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #e5e5e5;">
          <tr>
            <td style="padding:40px;">
              <p style="margin:0 0 8px;font-size:12px;font-family:monospace;color:#737373;letter-spacing:0.05em;text-transform:uppercase;">${appName}</p>
              <h1 style="margin:0 0 24px;font-size:24px;font-weight:700;color:#0a0a0a;letter-spacing:-0.02em;">Sign in</h1>
              <p style="margin:0 0 32px;font-size:15px;line-height:1.6;color:#525252;">
                Click the button below to sign in. This link expires in 10 minutes and can only be used once.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#0a0a0a;">
                    <a href="${url}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.01em;">
                      Sign in to ${appName}
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:32px 0 0;font-size:12px;color:#a3a3a3;line-height:1.6;">
                If you didn't request this, you can ignore this email. Your account is secure.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 40px;border-top:1px solid #e5e5e5;">
              <p style="margin:0;font-size:11px;color:#a3a3a3;font-family:monospace;">
                ${url}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
