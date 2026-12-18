import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-wide uppercase transition-colors",
  {
    variants: {
      variant: {
        lime: "bg-[#C8FF48] text-[#111315]",
        dark: "bg-[#1A1D20] text-[#F7F7F2] border border-[#2D3238]",
        light: "bg-[#EEEEEA] text-[#17191A] border border-[#DFE1DB]",
        outline: "border border-[#DFE1DB] text-[#777B7B]",
        "outline-dark": "border border-[#2D3238] text-[#A4A9AD]",
        success: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30",
        warning: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30",
        info: "bg-sky-500/15 text-sky-800 dark:text-sky-300 border border-sky-500/30",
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
