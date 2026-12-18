"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Clock, Cpu, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = [
  { id: "Web Applications", label: "Web App", baseWeeks: 4, baseUsd: 2500, baseInr: 180000 },
  { id: "Mobile Applications", label: "Mobile App", baseWeeks: 6, baseUsd: 4000, baseInr: 280000 },
  { id: "SaaS", label: "SaaS Platform", baseWeeks: 7, baseUsd: 5500, baseInr: 380000 },
  { id: "Enterprise Software", label: "Enterprise System", baseWeeks: 8, baseUsd: 7000, baseInr: 480000 },
  { id: "AI & Automation", label: "AI & Automation", baseWeeks: 4, baseUsd: 3000, baseInr: 220000 },
] as const;

const SCOPES = [
  { id: "mvp", label: "MVP / Prototype", multiplier: 1.0 },
  { id: "production", label: "Production v1", multiplier: 1.45 },
  { id: "scale", label: "Full-Scale Platform", multiplier: 2.0 },
] as const;

const MODULES = [
  { id: "auth", label: "Auth & RBAC", weeks: 1, usd: 600, inr: 45000 },
  { id: "payments", label: "Billing & Subscriptions", weeks: 1, usd: 800, inr: 60000 },
  { id: "admin", label: "Admin CMS & Analytics", weeks: 2, usd: 1200, inr: 90000 },
  { id: "ai", label: "LLM / AI Workflows", weeks: 2, usd: 1500, inr: 110000 },
  { id: "mobile", label: "iOS & Android Companion", weeks: 3, usd: 2200, inr: 160000 },
] as const;

function formatCurrency(amount: number, currency: "USD" | "INR"): string {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function ProjectConsultant() {
  const [projectType, setProjectType] = React.useState<string>("SaaS");
  const [scope, setScope] = React.useState<string>("production");
  const [selectedModules, setSelectedModules] = React.useState<string[]>(["auth", "admin"]);
  const [currency, setCurrency] = React.useState<"USD" | "INR">("USD");

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const selectedTypeObj =
    PROJECT_TYPES.find((p) => p.id === projectType) ?? PROJECT_TYPES[0];
  const selectedScopeObj = SCOPES.find((s) => s.id === scope) ?? SCOPES[1];
  const moduleObjs = MODULES.filter((m) => selectedModules.includes(m.id));

  const extraWeeks = moduleObjs.reduce((acc, m) => acc + m.weeks, 0);
  const minWeeks = Math.round(selectedTypeObj.baseWeeks * selectedScopeObj.multiplier + extraWeeks);
  const maxWeeks = minWeeks + 2;

  const baseCost =
    currency === "USD" ? selectedTypeObj.baseUsd : selectedTypeObj.baseInr;
  const moduleCost = moduleObjs.reduce(
    (acc, m) => acc + (currency === "USD" ? m.usd : m.inr),
    0
  );
  const lowEstimate = Math.round((baseCost * selectedScopeObj.multiplier + moduleCost) / 100) * 100;
  const highEstimate = Math.round((lowEstimate * 1.25) / 100) * 100;

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-12">
      {/* Left: Interactive Configurator */}
      <div className="space-y-6 rounded-2xl border border-[#272B30] bg-[#1A1D20] p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-[#C8FF48]" />
            <h3 className="font-heading text-lg font-bold text-[#F7F7F2]">
              Configure Your Scope
            </h3>
          </div>
          <div className="flex rounded-xl border border-[#272B30] bg-[#111315] p-1">
            {(["USD", "INR"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={cn(
                  "rounded-lg px-3 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer",
                  currency === curr
                    ? "bg-[#C8FF48] text-[#111315]"
                    : "text-[#A4A9AD] hover:text-[#F7F7F2]"
                )}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Project Type */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
            1. Product Category
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PROJECT_TYPES.map((pt) => (
              <button
                key={pt.id}
                type="button"
                onClick={() => setProjectType(pt.id)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                  projectType === pt.id
                    ? "border-[#C8FF48] bg-[#C8FF48]/15 text-[#C8FF48]"
                    : "border-[#272B30] bg-[#111315] text-[#C9CDD1] hover:border-[#777B7B]"
                )}
              >
                {pt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scope Tier */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
            2. Build Stage
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {SCOPES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScope(sc.id)}
                className={cn(
                  "rounded-xl border p-3 text-left text-xs font-medium transition-all cursor-pointer",
                  scope === sc.id
                    ? "border-[#C8FF48] bg-[#C8FF48]/15 text-[#F7F7F2]"
                    : "border-[#272B30] bg-[#111315] text-[#A4A9AD] hover:border-[#777B7B]"
                )}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modules */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
            3. Core Capabilities
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {MODULES.map((mod) => {
              const active = selectedModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                    active
                      ? "border-[#C8FF48] bg-[#C8FF48] text-[#111315] font-semibold"
                      : "border-[#272B30] bg-[#111315] text-[#C9CDD1] hover:border-[#777B7B]"
                  )}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Live Estimate & Blueprint */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#2D3238] bg-[#16191D] p-6 sm:p-8 lg:col-span-5">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#272B30] pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF48]">
              INDICATIVE ESTIMATE
            </span>
            <span className="font-mono text-[11px] text-[#777B7B]">
              {selectedScopeObj.label}
            </span>
          </div>

          <div>
            <p className="font-mono text-xs text-[#777B7B]">Estimated Investment</p>
            <p className="mt-1 font-heading text-3xl font-bold text-[#F7F7F2] sm:text-4xl">
              {formatCurrency(lowEstimate, currency)} –{" "}
              {formatCurrency(highEstimate, currency)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#272B30] bg-[#111315] p-4">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[11px] text-[#777B7B]">
                <Clock className="h-3.5 w-3.5 text-[#C8FF48]" /> Timeline
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-[#F7F7F2]">
                {minWeeks}–{maxWeeks} Weeks
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[11px] text-[#777B7B]">
                <Layers className="h-3.5 w-3.5 text-[#C8FF48]" /> Architecture
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-[#F7F7F2]">
                Next.js + SQL
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="flex items-center gap-1.5 font-mono text-xs text-[#777B7B]">
              <Cpu className="h-3.5 w-3.5 text-[#C8FF48]" /> Recommended Stack
            </p>
            <p className="text-xs leading-relaxed text-[#A4A9AD]">
              TypeScript, Next.js App Router, Supabase PostgreSQL with Row Level
              Security, and Vercel deployment
              {selectedModules.includes("mobile") ? " + Flutter / React Native" : ""}
              {selectedModules.includes("ai") ? " + Python LLM pipelines" : ""}.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#272B30] pt-6">
          <Button asChild size="lg" variant="primary" className="w-full rounded-full">
            <Link href={`/contact?type=${encodeURIComponent(projectType)}`}>
              Request Exact Proposal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-2.5 text-center font-mono text-[10px] text-[#777B7B]">
            Final quote confirmed after a free 30-minute discovery call.
          </p>
        </div>
      </div>
    </div>
  );
}
