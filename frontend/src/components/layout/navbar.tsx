"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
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

export function Navbar({ theme = "light" }: { theme?: "dark" | "light" }) {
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
            ? "border-b border-[#1F2937] bg-[#111827]/95 text-white backdrop-blur-xl"
            : "border-b border-transparent bg-[#111827]/80 text-white backdrop-blur-md"
          : scrolled
          ? "border-b border-[#E2E5E9] bg-[#FFFFFF]/95 text-[#111827] backdrop-blur-xl shadow-xs"
          : "border-b border-[#E2E5E9]/70 bg-[#FFFFFF]/90 text-[#111827] backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center focus-visible:outline-none"
        >
          <Image
            src={
              isDark
                ? "/images/softzoof-logo-white.png"
                : "/images/softzoof-logo.png"
            }
            alt="SoftZoof"
            width={146}
            height={30}
            priority
            className="h-7 w-auto object-contain"
          />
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
                      ? "bg-[#1F2937] text-[#EBF2FF]"
                      : "text-[#D1D5DB] hover:text-white"
                    : active
                    ? "bg-[#EBF2FF] text-[#0052CC] font-semibold"
                    : "text-[#4B5563] hover:text-[#111827]"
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
            className="rounded-full px-5"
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
              ? "border-[#1F2937] bg-[#1F2937] text-white"
              : "border-[#E2E5E9] bg-white text-[#111827]"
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
              ? "border-[#1F2937] bg-[#111827] text-white"
              : "border-[#E2E5E9] bg-[#FFFFFF] text-[#111827]"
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
                        ? "bg-[#1F2937] text-[#EBF2FF]"
                        : "text-white hover:bg-[#1F2937]"
                      : active
                      ? "bg-[#EBF2FF] text-[#0052CC] font-semibold"
                      : "text-[#111827] hover:bg-[#F4F5F7]"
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
