import type { Metadata } from "next";
import { Clock, Globe, Mail } from "lucide-react";
import { getSiteSettings, getSocialLinks } from "@backend/repositories/public";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { InquiryForm } from "@/components/contact/inquiry-form";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Contact SoftZoof to discuss your web application, mobile app, SaaS platform, or AI automation project.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [{ type }, settings, socialLinks] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getSocialLinks(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F2]">
      {/* Reference 12. Contact: Light 2-column split with lime icon badges & clean form */}
      <Navbar theme="light" />
      <main className="flex-1 bg-[#F7F7F2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#777B7B]">
                  Start a Project
                </span>
                <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#17191A] sm:text-6xl">
                  Get in Touch<span className="text-[#777B7B]">.</span>
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#525658] sm:text-lg">
                  Have a product in mind? Share your scope, timeline, and budget
                  range in INR or USD. Our founder-led team responds within 1–2
                  business days.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DFE1DB] bg-white p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C8FF48] text-[#111315]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="mt-1 block text-sm font-semibold text-[#17191A] hover:underline"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 border-t border-[#EEEEEA] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEEEEA] text-[#111315]">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                      Location &amp; Reach
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#17191A]">
                      {settings.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 border-t border-[#EEEEEA] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEEEEA] text-[#111315]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                      Timezone
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#17191A]">
                      {settings.timezone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm defaultProjectType={type} />
            </div>
          </div>
        </div>
      </main>
      <Footer settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
