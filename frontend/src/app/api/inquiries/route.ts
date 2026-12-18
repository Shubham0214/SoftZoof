import { NextResponse, type NextRequest } from "next/server";
import { inquirySchema } from "@backend/validation/schemas";
import {
  checkRateLimit,
  hashClientIp,
  verifyBotProtection,
} from "@backend/lib/rate-limit";
import { createInquiryRecord } from "@backend/repositories/admin";
import { dispatchInquiryEmails } from "@backend/lib/email";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const ipHash = hashClientIp(ip);

    const rate = await checkRateLimit(`inquiry:${ipHash}`, 5, 900);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many inquiry submissions. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Validation failed.";
      return NextResponse.json(
        { ok: false, error: firstIssue, issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const botCheck = await verifyBotProtection({
      honeypot: parsed.data.website_hp,
      formStartedAt: parsed.data.form_started_at,
      turnstileToken: parsed.data.turnstile_token,
      remoteIp: ip,
    });
    if (!botCheck.ok) {
      return NextResponse.json(
        { ok: false, error: botCheck.reason || "Verification failed." },
        { status: 400 }
      );
    }

    const userAgent = request.headers.get("user-agent") || "";
    const saved = await createInquiryRecord({
      input: parsed.data,
      ipHash,
      userAgent,
    });

    await dispatchInquiryEmails(parsed.data, saved.id);

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/inquiries] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while saving inquiry." },
      { status: 500 }
    );
  }
}
