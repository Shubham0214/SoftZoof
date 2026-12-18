"use client";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Project } from "@backend/types/domain";
import { PROJECT_CATEGORIES } from "@backend/validation/schemas";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const FILTER_TABS = ["All", ...PROJECT_CATEGORIES] as const;

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = React.useState<string>("All");
  const shouldReduceMotion = useReducedMotion();

  const filtered = React.useMemo(() => {
    if (selected === "All") return projects;
    return projects.filter((p) => p.project_type === selected);
  }, [projects, selected]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {FILTER_TABS.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={cn(
                "rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer",
                isActive
                  ? "bg-[#111315] text-[#C8FF48] shadow-sm"
                  : "border border-[#DFE1DB] bg-white text-[#525658] hover:border-[#17191A] hover:text-[#17191A]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#DFE1DB] bg-white p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#17191A]">
            No published projects in {selected} yet.
          </p>
          <p className="mt-2 text-sm text-[#777B7B]">
            Select another category or view all SoftZoof case studies.
          </p>
          <button
            type="button"
            onClick={() => setSelected("All")}
            className="mt-4 rounded-xl bg-[#111315] px-4 py-2 text-xs font-semibold text-[#C8FF48] cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-10 grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
