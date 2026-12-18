import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection({
  title = "Have an idea? Let's build something meaningful.",
  subtitle = "Tell us what you're planning. We'll help you turn the idea into a digital product.",
  contactEmail = "hello@softzoof.com",
}: {
  title?: string;
  subtitle?: string;
  contactEmail?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#111315] py-20 text-[#F7F7F2] sm:py-28">
      {/* Subtle 3D architectural grid & lime radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(200,255,72,0.12)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#272B30] bg-[#1A1D20]/90 p-8 sm:p-14">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
              Start a Conversation
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A4A9AD] sm:text-lg">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg" variant="primary" className="rounded-full px-7">
                <Link href="/contact">
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 font-mono text-sm text-[#C9CDD1] transition-colors hover:text-[#C8FF48]"
              >
                <Mail className="h-4 w-4 text-[#C8FF48]" />
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
