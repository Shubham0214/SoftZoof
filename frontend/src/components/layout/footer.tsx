import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings, SocialLink } from "@backend/types/domain";

interface FooterProps {
  settings: SiteSettings;
  socialLinks: SocialLink[];
}

export function Footer({ settings, socialLinks }: FooterProps) {
  return (
    <footer className="border-t border-[#1F2937] bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/softzoof-logo-white.png"
                alt={settings.studio_name}
                width={156}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="font-mono text-xs uppercase tracking-widest text-[#93C5FD]">
              {settings.tagline}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-[#D1D5DB]">
              {settings.positioning}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#1F2937]/70 px-3.5 py-1.5 font-mono text-xs text-[#EBF2FF]">
              <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
              {settings.availability_status}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D1D5DB]">
                <li><Link href="/about" className="hover:text-[#93C5FD]">About</Link></li>
                <li><Link href="/work" className="hover:text-[#93C5FD]">Work</Link></li>
                <li><Link href="/team" className="hover:text-[#93C5FD]">Team</Link></li>
                <li><Link href="/process" className="hover:text-[#93C5FD]">Process</Link></li>
                <li><Link href="/insights" className="hover:text-[#93C5FD]">Insights</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                Capabilities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D1D5DB]">
                <li><Link href="/services/web-development" className="hover:text-[#93C5FD]">Web Development</Link></li>
                <li><Link href="/services/mobile-app-development" className="hover:text-[#93C5FD]">Mobile Apps</Link></li>
                <li><Link href="/services/saas-development" className="hover:text-[#93C5FD]">SaaS Platforms</Link></li>
                <li><Link href="/services/ui-ux-design" className="hover:text-[#93C5FD]">UI/UX Design</Link></li>
                <li><Link href="/services/ai-automation" className="hover:text-[#93C5FD]">AI &amp; Automation</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D1D5DB]">
                <li>
                  <Link href="/contact" className="inline-flex items-center gap-1 text-[#93C5FD] hover:underline">
                    Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-[#93C5FD]">
                    {settings.contact_email}
                  </a>
                </li>
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#93C5FD]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1F2937] pt-8 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>{settings.footer_copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>{settings.location}</span>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
