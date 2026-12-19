import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E2E5E9] bg-white text-[#111827]",
        className
      )}
      {...props}
    />
  );
}

export function DarkCard({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#1F2937] bg-[#111827] text-white",
        className
      )}
      {...props}
    />
  );
}
