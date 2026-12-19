import type { Metadata } from "next";
import { getSiteSettings, getSocialLinks } from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "SoftZoof Privacy Policy and inquiry data handling practices.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const [settings, socialLinks] = await Promise.all([
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Navbar theme="light" />
      <main className="flex-1 bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#4B5563]">
            Legal
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#111827]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#4B5563]">
            Effective Date: December 2026 · {settings.studio_name}
          </p>

          <div className="space-y-5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            <p>
              SoftZoof respects your privacy. This policy explains what
              information we collect when you visit our website or submit a
              project inquiry, and how we use and protect it.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#111827]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry form, we collect your name,
              email address, company name (if provided), country, project scope,
              estimated budget range, timeline, and optional reference URLs. For
              abuse prevention, we also process a one-way cryptographic hash of
              your IP address for rate limiting.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#111827]">
              2. How We Use Information
            </h2>
            <p>
              Inquiry details are used solely to evaluate your project request,
              respond to you, and prepare proposals or technical scoping. We do
              not sell or rent your contact information to third parties.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#111827]">
              3. Data Storage &amp; Security
            </h2>
            <p>
              Inquiries are stored in Supabase PostgreSQL protected by Row
              Level Security (RLS) so only authorized SoftZoof administrators
              can access them.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#111827]">
              4. Contact &amp; Deletion Requests
            </h2>
            <p>
              You may request access to or deletion of your inquiry data at any
              time by emailing{" "}
              <a
                href={`mailto:${settings.contact_email}`}
                className="font-semibold text-[#111827] underline"
              >
                {settings.contact_email}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
