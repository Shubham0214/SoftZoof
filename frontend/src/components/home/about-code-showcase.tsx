export function AboutCodeShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[480px]">
      <div className="overflow-hidden rounded-2xl border border-[#374151] bg-[#0B1120] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#1F2937] bg-[#111827] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
          </div>
          <span className="font-mono text-[11px] text-[#93C5FD]">
            architecture.ts
          </span>
        </div>
        <div className="p-6 font-mono text-xs leading-relaxed text-[#D1D5DB] space-y-2">
          <p className="text-[#9CA3AF]">{`// SoftZoof Engineering Standard`}</p>
          <p>
            <span className="text-[#60A5FA]">export const</span> studio = {"{"}
          </p>
          <p className="pl-4">
            frontend: <span className="text-[#93C5FD]">&quot;Next.js + TypeScript&quot;</span>,
          </p>
          <p className="pl-4">
            backend: <span className="text-[#93C5FD]">&quot;PostgreSQL + RLS&quot;</span>,
          </p>
          <p className="pl-4">
            mobile: <span className="text-[#93C5FD]">&quot;Flutter / React Native&quot;</span>,
          </p>
          <p className="pl-4">
            delivery: <span className="text-[#93C5FD]">&quot;Weekly Staging Builds&quot;</span>,
          </p>
          <p>{"};"}</p>
        </div>
      </div>
    </div>
  );
}
