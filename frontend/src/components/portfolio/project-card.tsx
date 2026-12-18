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
        <div className="flex h-full w-full items-center justify-center gap-4 bg-[#111315] p-6">
          {/* Mobile booking mockup */}
          <div className="w-36 rounded-2xl border border-[#2D3238] bg-[#1A1D20] p-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#C8FF48]">LOOKBOOK</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF48]" />
            </div>
            <div className="mt-3 rounded-xl bg-[#111315] p-2.5">
              <div className="h-2 w-16 rounded bg-[#F7F7F2]/80" />
              <div className="mt-1.5 h-1.5 w-24 rounded bg-[#777B7B]/60" />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg bg-[#C8FF48] py-1.5 text-center font-mono text-[9px] font-bold text-[#111315]">
                10:30 AM
              </div>
              <div className="rounded-lg border border-[#2D3238] py-1.5 text-center font-mono text-[9px] text-[#A4A9AD]">
                12:00 PM
              </div>
            </div>
          </div>
          {/* Salon schedule panel */}
          <div className="hidden w-48 rounded-2xl border border-[#2D3238] bg-[#16191D] p-3.5 shadow-xl sm:block">
            <span className="font-mono text-[9px] uppercase text-[#777B7B]">
              Salon Calendar
            </span>
            <div className="mt-2.5 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#1A1D20] px-2.5 py-2">
                <span className="h-2 w-20 rounded bg-[#F7F7F2]/60" />
                <span className="h-2 w-8 rounded bg-[#C8FF48]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#1A1D20] px-2.5 py-2">
                <span className="h-2 w-16 rounded bg-[#F7F7F2]/40" />
                <span className="h-2 w-10 rounded bg-[#777B7B]/50" />
              </div>
            </div>
          </div>
        </div>
      );

    case "dac-hirring":
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#111315] p-6">
          <div className="w-full max-w-sm rounded-2xl border border-[#2D3238] bg-[#1A1D20] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#272B30] pb-2.5">
              <span className="font-mono text-[10px] text-[#C8FF48]">
                DAC-HIRRING // CRM PIPELINE
              </span>
              <span className="font-mono text-[9px] text-[#777B7B]">CANDIDATES</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Screening", "Verified", "Shortlist"].map((col, idx) => (
                <div key={col} className="rounded-xl bg-[#111315] p-2">
                  <span className="font-mono text-[9px] text-[#A4A9AD]">{col}</span>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-5 rounded border border-[#272B30] bg-[#1A1D20]" />
                    <div
                      className={`h-5 rounded ${
                        idx === 1
                          ? "border border-[#C8FF48]/50 bg-[#C8FF48]/15"
                          : "border border-[#272B30] bg-[#1A1D20]"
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
        <div className="flex h-full w-full items-center justify-center bg-[#111315] p-6">
          <div className="w-full max-w-sm rounded-2xl border border-[#2D3238] bg-[#1A1D20] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#272B30] pb-2.5">
              <span className="font-mono text-[10px] text-[#C8FF48]">
                HMS // CLINICAL OPS
              </span>
              <span className="rounded bg-[#C8FF48]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#C8FF48]">
                RBAC ACTIVE
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="col-span-1 space-y-1.5 rounded-xl bg-[#111315] p-2.5">
                <div className="h-2 w-full rounded bg-[#C8FF48]/70" />
                <div className="h-2 w-4/5 rounded bg-[#2A3036]" />
                <div className="h-2 w-3/5 rounded bg-[#2A3036]" />
              </div>
              <div className="col-span-2 space-y-2 rounded-xl bg-[#111315] p-2.5">
                <div className="flex justify-between">
                  <div className="h-2.5 w-20 rounded bg-[#F7F7F2]/70" />
                  <div className="h-2.5 w-10 rounded bg-[#C8FF48]" />
                </div>
                <div className="h-10 rounded-lg border border-[#272B30] bg-[#1A1D20]" />
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full items-center justify-center gap-4 bg-[#111315] p-6">
          <div className="w-full max-w-xs rounded-2xl border border-[#2D3238] bg-[#1A1D20] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#272B30] pb-2">
              <span className="font-mono text-[10px] text-[#C8FF48]">
                RESTAURANT OS // KDS
              </span>
              <span className="font-mono text-[9px] text-[#A4A9AD]">TABLE 04</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#111315] px-3 py-2">
                <span className="h-2 w-24 rounded bg-[#F7F7F2]/70" />
                <span className="rounded bg-[#C8FF48] px-2 py-0.5 font-mono text-[9px] font-bold text-[#111315]">
                  PREPARING
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#111315] px-3 py-2">
                <span className="h-2 w-20 rounded bg-[#F7F7F2]/50" />
                <span className="rounded border border-[#2D3238] px-2 py-0.5 font-mono text-[9px] text-[#A4A9AD]">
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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFE1DB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#17191A]/40 hover:shadow-xl">
      <Link
        href={`/work/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#111315]"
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
            <span className="font-mono text-xs uppercase tracking-wider text-[#777B7B]">
              {project.project_type}
            </span>
            <Badge variant={STATUS_BADGE_MAP[project.status]}>
              {project.status}
            </Badge>
          </div>

          <h3 className="mt-3 font-heading text-2xl font-bold text-[#17191A]">
            <Link
              href={`/work/${project.slug}`}
              className="hover:underline focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#525658]">
            {project.short_description}
          </p>

          {techs.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {techs.slice(0, 5).map((tech) => (
                <span
                  key={tech.id}
                  className="rounded-md border border-[#DFE1DB] bg-[#F7F7F2] px-2.5 py-1 font-mono text-[11px] text-[#17191A]"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#EEEEEA] pt-4">
          <span className="font-mono text-xs text-[#777B7B]">
            {project.industry}
          </span>
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17191A] transition-colors group-hover:text-[#111315]"
          >
            View Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
