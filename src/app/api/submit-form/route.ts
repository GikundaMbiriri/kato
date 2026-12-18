import { NextResponse } from "next/server";

const RECIPIENT_EMAIL =
  process.env.FORM_RECIPIENT_EMAIL?.trim() || "ology.ug@gmail.com";

type SubmitPayload = {
  formType?: string;
  subject?: string;
  fields?: Record<string, string>;
};

function formatPlainText(
  formType: string,
  fields: Record<string, string>,
): string {
  const lines = [`Form: ${formType}`, ""];
  for (const [key, value] of Object.entries(fields)) {
    if (!value) continue;
    lines.push(`${key}: ${value}`);
  }
  return lines.join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatHtml(
  formType: string,
  fields: Record<string, string>,
): string {
  const rows = Object.entries(fields)
    .filter(([, value]) => Boolean(value))
    .map(
      ([key, value]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:600;vertical-align:top;">${escapeHtml(
          key,
        )}</td><td style="padding:6px 12px;border:1px solid #ddd;white-space:pre-wrap;">${escapeHtml(
          value,
        )}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;color:#222;">
      <h2 style="margin:0 0 12px;">${escapeHtml(formType)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:680px;font-size:14px;">
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SubmitPayload;
    const formType = body.formType?.trim() || "KATO Directory Form";
    const subject = body.subject?.trim() || `New ${formType} Submission`;
    const fields = body.fields ?? {};

    const replyTo = fields.email || fields.Email || undefined;

    // Option 1: Resend API if configured in environment
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "KATO Directory <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [RECIPIENT_EMAIL],
          subject,
          reply_to: replyTo,
          text: formatPlainText(formType, fields),
          html: formatHtml(formType, fields),
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend email failed:", errText);
        return NextResponse.json(
          { error: "Unable to send submission right now. Please try again." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    }

    // Option 2: Zero-config FormSubmit relay to ology.ug@gmail.com
    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: request.headers.get("origin") || "http://localhost:3000",
          Referer: request.headers.get("referer") || "http://localhost:3000/",
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          ...(replyTo ? { _replyto: replyTo } : {}),
          "Form Type": formType,
          ...fields,
        }),
      },
    );

    if (!formSubmitRes.ok) {
      const errText = await formSubmitRes.text();
      console.error("FormSubmit relay failed:", errText);
      return NextResponse.json(
        { error: "Unable to send submission right now. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Form submission error:", error);
    return NextResponse.json(
      { error: "Invalid form submission." },
      { status: 400 },
    );
  }
}
