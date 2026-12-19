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
    <section className="relative overflow-hidden bg-[#111827] py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(0,82,204,0.28)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#1F2937] bg-[#1F2937]/50 p-8 sm:p-14">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#93C5FD]">
              Start a Conversation
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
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
                className="inline-flex items-center gap-2 font-mono text-sm text-[#D1D5DB] transition-colors hover:text-[#93C5FD]"
              >
                <Mail className="h-4 w-4 text-[#3B82F6]" />
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
