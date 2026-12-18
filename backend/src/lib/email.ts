import type { InquiryInput } from "../validation/schemas";

export interface EmailDispatchResult {
  studioNotified: boolean;
  prospectConfirmed: boolean;
  mode: "resend" | "log-only";
}

async function sendViaResend(payload: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.STUDIO_FROM_EMAIL || "SoftZoof <noreply@softzoof.com>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [payload.to],
      subject: payload.subject,
      html: payload.html,
      reply_to: payload.replyTo,
    }),
  });

  return res.ok;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Sends both studio notification and prospect confirmation emails for a new inquiry.
 */
export async function dispatchInquiryEmails(
  inquiry: InquiryInput,
  inquiryId: string
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const studioEmail = process.env.STUDIO_NOTIFICATION_EMAIL || "hello@softzoof.com";

  if (!apiKey) {
    console.info("[SoftZoof Email] RESEND_API_KEY not configured; logged inquiry:", {
      inquiryId,
      name: inquiry.name,
      email: inquiry.email,
      project_type: inquiry.project_type,
      budget: `${inquiry.budget_currency} ${inquiry.budget_range}`,
    });
    return { studioNotified: false, prospectConfirmed: false, mode: "log-only" };
  }

  const studioHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#17191A;">
      <h2 style="margin-bottom:8px;">New Project Inquiry — SoftZoof</h2>
      <p style="color:#777B7B;margin-top:0;">Inquiry ID: ${escapeHtml(inquiryId)}</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0;">
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Name</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.name)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Email</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.email)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Company</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.company || "—")}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Country</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.country)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Project Type</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.project_type)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Budget</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.budget_currency)} ${escapeHtml(inquiry.budget_range)}</td></tr>
        <tr><td style="padding:8px;border-bottom:1px solid #DFE1DB;"><strong>Timeline</strong></td><td style="padding:8px;border-bottom:1px solid #DFE1DB;">${escapeHtml(inquiry.timeline)}</td></tr>
      </table>
      <p><strong>Project Description:</strong></p>
      <p style="white-space:pre-wrap;background:#F7F7F2;padding:12px;border-radius:8px;">${escapeHtml(inquiry.description)}</p>
    </div>
  `;

  const prospectHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#17191A;">
      <div style="background:#111315;color:#F7F7F2;padding:24px;border-radius:12px;">
        <span style="color:#C8FF48;font-family:monospace;font-size:12px;letter-spacing:1px;">SOFTZOOF STUDIO</span>
        <h2 style="margin:8px 0 0;color:#F7F7F2;">We received your project inquiry.</h2>
      </div>
      <div style="padding:20px 4px;">
        <p>Hi ${escapeHtml(inquiry.name)},</p>
        <p>Thank you for reaching out to <strong>SoftZoof</strong> regarding your <strong>${escapeHtml(inquiry.project_type)}</strong> project. Our founder-led engineering team has received your brief and will review it within 1–2 business days.</p>
        <p style="color:#777B7B;font-size:13px;">Reference: ${escapeHtml(inquiryId)}</p>
        <p>Best regards,<br/>SoftZoof Studio<br/><em>Ideas to Impact.</em></p>
      </div>
    </div>
  `;

  const [studioNotified, prospectConfirmed] = await Promise.all([
    sendViaResend({
      to: studioEmail,
      subject: `[SoftZoof Inquiry] ${inquiry.project_type} — ${inquiry.name}`,
      html: studioHtml,
      replyTo: inquiry.email,
    }).catch(() => false),
    sendViaResend({
      to: inquiry.email,
      subject: "We received your inquiry — SoftZoof",
      html: prospectHtml,
      replyTo: studioEmail,
    }).catch(() => false),
  ]);

  return { studioNotified, prospectConfirmed, mode: "resend" };
}
