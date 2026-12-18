import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#DFE1DB] bg-white text-[#17191A]",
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
        "rounded-2xl border border-[#272B30] bg-[#1A1D20] text-[#F7F7F2]",
        className
      )}
      {...props}
    />
  );
}
