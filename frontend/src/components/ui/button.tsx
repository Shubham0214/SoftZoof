import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF48] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#C8FF48] text-[#111315] hover:bg-[#b8f233] active:scale-[0.99] font-semibold shadow-sm",
        dark: "bg-[#111315] text-[#F7F7F2] hover:bg-[#1A1D20] border border-[#272B30]",
        outline:
          "border border-[#DFE1DB] bg-transparent text-[#17191A] hover:bg-[#EEEEEA]",
        "outline-dark":
          "border border-[#2D3238] bg-transparent text-[#F7F7F2] hover:bg-[#1A1D20] hover:border-[#C8FF48]/60",
        ghost: "hover:bg-[#EEEEEA] text-[#17191A]",
        "ghost-dark": "hover:bg-[#1A1D20] text-[#F7F7F2]",
        destructive: "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
