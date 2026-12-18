import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings, SocialLink } from "@backend/types/domain";

interface FooterProps {
  settings: SiteSettings;
  socialLinks: SocialLink[];
}

export function Footer({ settings, socialLinks }: FooterProps) {
  return (
    <footer className="border-t border-[#272B30] bg-[#111315] text-[#F7F7F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#272B30] bg-[#1A1D20] font-heading text-sm font-bold text-[#C8FF48]">
                SZ
              </span>
              <span className="font-heading text-xl font-bold tracking-wider">
                SOFTZOOF
              </span>
            </Link>
            <p className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
              {settings.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#A4A9AD]">
              {settings.positioning}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#272B30] bg-[#1A1D20] px-3.5 py-1.5 font-mono text-xs text-[#C8FF48]">
              <span className="h-2 w-2 rounded-full bg-[#C8FF48]" />
              {settings.availability_status}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9CDD1]">
                <li><Link href="/about" className="hover:text-[#C8FF48]">About</Link></li>
                <li><Link href="/work" className="hover:text-[#C8FF48]">Work</Link></li>
                <li><Link href="/team" className="hover:text-[#C8FF48]">Team</Link></li>
                <li><Link href="/process" className="hover:text-[#C8FF48]">Process</Link></li>
                <li><Link href="/insights" className="hover:text-[#C8FF48]">Insights</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9CDD1]">
                <li><Link href="/services/web-development" className="hover:text-[#C8FF48]">Web Development</Link></li>
                <li><Link href="/services/mobile-app-development" className="hover:text-[#C8FF48]">Mobile Apps</Link></li>
                <li><Link href="/services/saas-development" className="hover:text-[#C8FF48]">SaaS Platforms</Link></li>
                <li><Link href="/services/ui-ux-design" className="hover:text-[#C8FF48]">UI/UX Design</Link></li>
                <li><Link href="/services/ai-automation" className="hover:text-[#C8FF48]">AI & Automation</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9CDD1]">
                <li>
                  <Link href="/contact" className="inline-flex items-center gap-1 text-[#C8FF48] hover:underline">
                    Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-[#C8FF48]">
                    {settings.contact_email}
                  </a>
                </li>
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#C8FF48]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#272B30] pt-8 text-xs text-[#777B7B] sm:flex-row sm:items-center">
          <p>{settings.footer_copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{settings.location}</span>
            <Link href="/privacy" className="hover:text-[#F7F7F2]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#F7F7F2]">Terms</Link>
            <Link href="/admin" className="hover:text-[#F7F7F2]">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
