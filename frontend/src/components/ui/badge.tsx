import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-wide uppercase transition-colors",
  {
    variants: {
      variant: {
        lime: "bg-[#EBF2FF] text-[#0052CC] border border-[#0052CC]/20",
        cobalt: "bg-[#0052CC] text-white",
        dark: "bg-[#111827] text-white border border-[#1F2937]",
        light: "bg-[#F4F5F7] text-[#111827] border border-[#E2E5E9]",
        outline: "border border-[#E2E5E9] text-[#4B5563]",
        "outline-dark": "border border-[#374151] text-[#D1D5DB]",
        success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
        warning: "bg-amber-50 text-amber-800 border border-amber-200",
        info: "bg-[#EBF2FF] text-[#0052CC] border border-[#0052CC]/25",
      },
    },
    defaultVariants: {
      variant: "light",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
