import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectStatus } from "@backend/types/domain";
import { Badge } from "@/components/ui/badge";

const STATUS_BADGE_MAP: Record<
  ProjectStatus,
  "success" | "info" | "warning" | "outline"
> = {
  Live: "success",
  "In Development": "info",
  Prototype: "warning",
  Draft: "outline",
  Archived: "outline",
};

function ProjectMockup({ project }: { project: Project }) {
  switch (project.slug) {
    case "lookbook":
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-[#111827] p-6">
          <div className="w-36 rounded-2xl border border-[#374151] bg-[#1F2937] p-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#93C5FD]">LOOKBOOK</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            </div>
            <div className="mt-3 rounded-xl bg-[#111827] p-2.5">
              <div className="h-2 w-16 rounded bg-white/80" />
              <div className="mt-1.5 h-1.5 w-24 rounded bg-[#9CA3AF]/60" />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-[#0052CC] py-1.5 text-center font-mono text-[9px] font-bold text-white">
                10:30 AM
              </div>
              <div className="rounded-lg border border-[#374151] py-1.5 text-center font-mono text-[9px] text-[#D1D5DB]">
                12:00 PM
              </div>
            </div>
          </div>
          <div className="hidden w-48 rounded-2xl border border-[#374151] bg-[#1F2937]/80 p-3.5 shadow-xl sm:block">
            <span className="font-mono text-[9px] uppercase text-[#9CA3AF]">
              Salon Calendar
            </span>
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#111827] px-2.5 py-2">
                <span className="h-2 w-20 rounded bg-white/60" />
                <span className="h-2 w-8 rounded bg-[#3B82F6]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#111827] px-2.5 py-2">
                <span className="h-2 w-16 rounded bg-white/40" />
                <span className="h-2 w-10 rounded bg-[#4B5563]" />
              </div>
            </div>
          </div>
        </div>
      );

    case "dac-hirring":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#111827] p-6">
          <div className="w-full max-w-sm rounded-2xl border border-[#374151] bg-[#1F2937] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#374151] pb-2.5">
              <span className="font-mono text-[10px] text-[#93C5FD]">
                DAC-HIRRING // CRM PIPELINE
              </span>
              <span className="font-mono text-[9px] text-[#9CA3AF]">CANDIDATES</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Screening", "Verified", "Shortlist"].map((col, idx) => (
                <div key={col} className="rounded-xl bg-[#111827] p-2">
                  <span className="font-mono text-[9px] text-[#D1D5DB]">{col}</span>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-5 rounded border border-[#374151] bg-[#1F2937]" />
                    <div
                      className={`h-5 rounded ${
                        idx === 1
                          ? "border border-[#3B82F6]/60 bg-[#0052CC]/30"
                          : "border border-[#374151] bg-[#1F2937]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "hospital-management-system":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#111827] p-6">
          <div className="w-full max-w-sm rounded-2xl border border-[#374151] bg-[#1F2937] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#374151] pb-2.5">
              <span className="font-mono text-[10px] text-[#93C5FD]">
                HMS // CLINICAL OPS
              </span>
              <span className="rounded bg-[#0052CC]/30 px-1.5 py-0.5 font-mono text-[9px] text-[#93C5FD]">
                RBAC ACTIVE
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="col-span-1 space-y-1.5 rounded-xl bg-[#111827] p-2.5">
                <div className="h-2 w-full rounded bg-[#3B82F6]" />
                <div className="h-2 w-4/5 rounded bg-[#374151]" />
                <div className="h-2 w-3/5 rounded bg-[#374151]" />
              </div>
              <div className="col-span-2 space-y-2 rounded-xl bg-[#111827] p-2.5">
                <div className="flex justify-between">
                  <div className="h-2.5 w-20 rounded bg-white/70" />
                  <div className="h-2.5 w-10 rounded bg-[#0052CC]" />
                </div>
                <div className="h-10 rounded-lg border border-[#374151] bg-[#1F2937]" />
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-[#111827] p-6">
          <div className="w-full max-w-xs rounded-2xl border border-[#374151] bg-[#1F2937] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#374151] pb-2">
              <span className="font-mono text-[10px] text-[#93C5FD]">
                RESTAURANT OS // KDS
              </span>
              <span className="font-mono text-[9px] text-[#D1D5DB]">TABLE 04</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2">
                <span className="h-2 w-24 rounded bg-white/70" />
                <span className="rounded bg-[#0052CC] px-2 py-0.5 font-mono text-[9px] font-bold text-white">
                  PREPARING
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#111827] px-3 py-2">
                <span className="h-2 w-20 rounded bg-white/50" />
                <span className="rounded border border-[#374151] px-2 py-0.5 font-mono text-[9px] text-[#D1D5DB]">
                  QR ORDER
                </span>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function ProjectCard({ project }: { project: Project }) {
  const techs = project.technologies ?? [];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E5E9] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0052CC]/40 hover:shadow-xl">
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#111827]"
      >
        {project.cover_image_url ? (
          <Image
            src={project.cover_image_url}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectMockup project={project} />
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#4B5563]">
              {project.project_type}
            </span>
            <Badge variant={STATUS_BADGE_MAP[project.status]}>
              {project.status}
            </Badge>
          </div>

          <h3 className="mt-3 font-heading text-2xl font-bold text-[#111827]">
            <Link
              href={`/work/${project.slug}`}
              className="hover:text-[#0052CC] focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4B5563]">
            {project.short_description}
          </p>

          {techs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {techs.slice(0, 5).map((tech) => (
                <span
                  key={tech.id}
                  className="rounded-md border border-[#E2E5E9] bg-[#F4F5F7] px-2.5 py-1 font-mono text-[11px] text-[#111827]"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#E2E5E9] pt-4">
          <span className="font-mono text-xs text-[#4B5563]">
            {project.industry}
          </span>
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] transition-colors group-hover:text-[#003D99]"
          >
            View Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
