import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { personalities } from "@/lib/personalities";

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email service not configured. Add RESEND_API_KEY to .env.local" },
      { status: 500 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  let body: { email: string; type: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { email, type } = body;

  if (!email || !type) {
    return NextResponse.json({ error: "Missing email or type" }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const personality = personalities[type.toUpperCase()];
  if (!personality) {
    return NextResponse.json({ error: "Invalid personality type" }, { status: 400 });
  }

  const fromDomain = process.env.EMAIL_FROM ?? "yourtype@resend.dev";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://yourtype.app";

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your personality type · yourtype</title>
</head>
<body style="margin:0;padding:0;background:#090909;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#090909;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:560px;background:#111111;border:1px solid rgba(240,235,227,0.06);">

          <!-- Top accent bar -->
          <tr>
            <td style="height:3px;background:${personality.accent};"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding:32px 40px 0;">
              <p style="margin:0;font-size:16px;color:#C8A96E;font-style:italic;letter-spacing:0.02em;">yourtype</p>
            </td>
          </tr>

          <!-- Type block -->
          <tr>
            <td style="padding:32px 40px 24px;">
              <p style="margin:0 0 4px;font-size:64px;font-weight:700;color:${personality.accent};letter-spacing:0.05em;line-height:1;">${personality.type}</p>
              <p style="margin:0 0 6px;font-size:22px;color:#F0EBE3;font-weight:400;">${personality.name}</p>
              <p style="margin:0;font-size:12px;color:${personality.accent};opacity:0.65;letter-spacing:0.06em;font-style:italic;">${personality.tagline}</p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px;">
              <div style="height:1px;background:rgba(240,235,227,0.07);"></div>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="padding:24px 40px;">
              <p style="margin:0;font-size:14px;line-height:1.75;color:rgba(240,235,227,0.75);font-weight:300;">${personality.description}</p>
            </td>
          </tr>

          <!-- Strengths -->
          <tr>
            <td style="padding:0 40px 20px;">
              <p style="margin:0 0 12px;font-size:10px;color:${personality.accent};letter-spacing:0.12em;text-transform:uppercase;opacity:0.8;">Strengths</p>
              ${personality.strengths.map((s) => `<p style="margin:0 0 6px;font-size:13px;color:rgba(240,235,227,0.65);font-weight:300;">· ${s}</p>`).join("")}
            </td>
          </tr>

          <!-- Challenges -->
          <tr>
            <td style="padding:0 40px 24px;">
              <p style="margin:0 0 12px;font-size:10px;color:rgba(240,235,227,0.35);letter-spacing:0.12em;text-transform:uppercase;">Challenges</p>
              ${personality.challenges.map((c) => `<p style="margin:0 0 6px;font-size:13px;color:rgba(240,235,227,0.4);font-weight:300;">· ${c}</p>`).join("")}
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 40px;">
              <div style="height:1px;background:rgba(240,235,227,0.07);"></div>
            </td>
          </tr>

          <!-- Famous -->
          <tr>
            <td style="padding:20px 40px 28px;">
              <p style="margin:0 0 8px;font-size:10px;color:rgba(240,235,227,0.3);letter-spacing:0.12em;text-transform:uppercase;">Notable ${personality.type}s</p>
              <p style="margin:0;font-size:13px;color:rgba(240,235,227,0.45);font-weight:300;">${personality.famous.join(" · ")}</p>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 40px 32px;text-align:center;">
              <a href="${appUrl}/result?type=${personality.type}" style="display:inline-block;border:1px solid ${personality.accent};color:${personality.accent};padding:12px 32px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;">Share your type</a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 40px;border-top:1px solid rgba(240,235,227,0.05);">
              <p style="margin:0;font-size:11px;color:rgba(240,235,227,0.2);text-align:center;">yourtype · discover your personality</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  try {
    await resend.emails.send({
      from: fromDomain,
      to: email,
      subject: `You're ${personality.name} — ${personality.type} · yourtype`,
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("Email send error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}
