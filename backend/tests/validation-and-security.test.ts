import { describe, expect, it } from "vitest";
import {
  inquirySchema,
  projectInputSchema,
  checkRateLimit,
  verifyBotProtection,
  hashClientIp,
} from "../src/index";

describe("inquirySchema validation", () => {
  const validPayload = {
    name: "Aarav Sharma",
    email: "aarav@example.com",
    company: "Acme Health",
    country: "India",
    project_type: "SaaS",
    budget_currency: "INR" as const,
    budget_range: "₹4,00,000 – ₹10,00,000",
    timeline: "2–4 months",
    description:
      "We need a multi-tenant patient portal with appointment scheduling and billing.",
    reference_urls: ["https://example.com"],
  };

  it("accepts a valid inquiry payload", () => {
    const result = inquirySchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short description", () => {
    const result = inquirySchema.safeParse({
      ...validPayload,
      email: "not-an-email",
      description: "too short",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid currency", () => {
    const result = inquirySchema.safeParse({
      ...validPayload,
      budget_currency: "EUR",
    });
    expect(result.success).toBe(false);
  });
});

describe("projectInputSchema validation", () => {
  it("enforces valid slug and status enum", () => {
    const valid = projectInputSchema.safeParse({
      title: "LookBook",
      slug: "lookbook",
      short_description: "Salon service booking ecosystem for clients and owners.",
      industry: "Beauty & Wellness",
      project_type: "Mobile Applications",
      status: "In Development",
      is_published: true,
      is_featured: true,
      sort_order: 1,
    });
    expect(valid.success).toBe(true);

    const badSlug = projectInputSchema.safeParse({
      title: "Bad Slug",
      slug: "Bad Slug!",
      short_description: "Short description with enough characters.",
      industry: "Tech",
      project_type: "SaaS",
      status: "Draft",
    });
    expect(badSlug.success).toBe(false);
  });
});

describe("rate limiting and bot protection", () => {
  it("hashes IP deterministically", () => {
    const h1 = hashClientIp("127.0.0.1");
    const h2 = hashClientIp("127.0.0.1");
    expect(h1).toBe(h2);
    expect(h1.length).toBe(24);
  });

  it("blocks requests exceeding limit", async () => {
    const key = `test-key-${Date.now()}`;
    const r1 = await checkRateLimit(key, 2, 60);
    const r2 = await checkRateLimit(key, 2, 60);
    const r3 = await checkRateLimit(key, 2, 60);
    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(false);
  });

  it("rejects honeypot and instant submissions", async () => {
    const hp = await verifyBotProtection({ honeypot: "http://spam.example" });
    expect(hp.ok).toBe(false);

    const fast = await verifyBotProtection({ formStartedAt: Date.now() - 200 });
    expect(fast.ok).toBe(false);

    const human = await verifyBotProtection({ formStartedAt: Date.now() - 5000 });
    expect(human.ok).toBe(true);
  });
});
