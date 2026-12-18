import type { Metadata } from "next";
import { getSiteSettings, getSocialLinks } from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing use of the SoftZoof website and services.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const [settings, socialLinks] = await Promise.all([
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      <Navbar theme="light" />
      <main className="flex-1 bg-[#F7F7F2] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
            Legal
          </span>
          <h1 className="font-heading text-4xl font-bold text-[#17191A]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#777B7B]">
            Effective Date: December 2026 · {settings.studio_name}
          </p>

          <div className="space-y-5 text-sm leading-relaxed text-[#525658] sm:text-base">
            <h2 className="font-heading text-xl font-bold text-[#17191A]">
              1. Website Use
            </h2>
            <p>
              By accessing this website, you agree to use it for lawful
              purposes only and not to attempt unauthorized access, automated
              scraping, or disruption of our inquiry APIs.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#17191A]">
              2. Project Engagements
            </h2>
            <p>
              Submitting a project inquiry through this website does not create
              a binding client-agency contract. All software development,
              design, and consulting engagements are governed by a separate
              written Statement of Work (SOW) signed by both parties.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#17191A]">
              3. Intellectual Property
            </h2>
            <p>
              All SoftZoof brand assets, case study copy, and website source
              elements remain the property of SoftZoof unless otherwise
              specified in a client agreement.
            </p>
            <h2 className="font-heading text-xl font-bold text-[#17191A]">
              4. Contact
            </h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a
                href={`mailto:${settings.contact_email}`}
                className="font-semibold text-[#17191A] underline"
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
