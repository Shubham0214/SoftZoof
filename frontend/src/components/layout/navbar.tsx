"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/team", label: "Team" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="7"
        fill="#1A1D20"
        stroke="#272B30"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 9.5H19.5L9.5 18.5H19.5"
        stroke="#C8FF48"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const isDark = theme === "dark";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isDark
          ? scrolled
            ? "border-b border-[#272B30] bg-[#111315]/90 text-[#F7F7F2] backdrop-blur-xl"
            : "border-b border-transparent bg-[#111315]/70 text-[#F7F7F2] backdrop-blur-md"
          : scrolled
          ? "border-b border-[#DFE1DB] bg-[#F7F7F2]/92 text-[#17191A] backdrop-blur-xl"
          : "border-b border-[#DFE1DB]/60 bg-[#F7F7F2]/85 text-[#17191A] backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight focus-visible:outline-none"
        >
          <BrandMark />
          <span className="tracking-wider">SOFTZOOF</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isDark
                    ? active
                      ? "bg-[#1A1D20] text-[#C8FF48]"
                      : "text-[#A4A9AD] hover:text-[#F7F7F2]"
                    : active
                    ? "bg-[#EEEEEA] text-[#17191A] font-semibold"
                    : "text-[#525658] hover:text-[#17191A]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            asChild
            size="sm"
            variant="primary"
            className="rounded-full bg-[#C8FF48] px-5 text-[#111315] hover:bg-[#b8f233]"
          >
            <Link href="/contact">
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden",
            isDark
              ? "border-[#272B30] bg-[#16191D] text-[#F7F7F2]"
              : "border-[#DFE1DB] bg-white text-[#17191A]"
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={cn(
            "border-t px-4 pb-6 pt-4 lg:hidden",
            isDark
              ? "border-[#272B30] bg-[#111315] text-[#F7F7F2]"
              : "border-[#DFE1DB] bg-[#F7F7F2] text-[#17191A]"
          )}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    isDark
                      ? active
                        ? "bg-[#1A1D20] text-[#C8FF48]"
                        : "text-[#F7F7F2] hover:bg-[#1A1D20]"
                      : active
                      ? "bg-[#EEEEEA] text-[#17191A] font-semibold"
                      : "text-[#17191A] hover:bg-[#EEEEEA]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-current/10 pt-3">
              <Button asChild className="w-full rounded-full" size="lg" variant="primary">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
