import type { Technology } from "@backend/types/domain";

const CORE_TICKER_LABELS = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "FLUTTER",
  "SUPABASE",
  "POSTGRESQL",
  "FIREBASE",
  "CLOUD",
];

export function TechTicker({ technologies }: { technologies: Technology[] }) {
  const labels =
    technologies.length > 0
      ? Array.from(
          new Set([...CORE_TICKER_LABELS, ...technologies.map((t) => t.name.toUpperCase())])
        ).slice(0, 12)
      : CORE_TICKER_LABELS;

  const items = [...labels, ...labels];

  return (
    <section
      aria-label="Core technology stack"
      className="overflow-hidden border-y border-[#272B30] bg-[#16191D] py-4"
    >
      <div className="animate-marquee flex items-center gap-10">
        {items.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-3 text-[#C9CDD1]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF48]" />
            <span className="font-mono text-xs tracking-widest uppercase">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
