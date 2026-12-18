"use client";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#111827] text-white shadow-sm hover:bg-[#111827]/90 active:bg-[#111827] border border-[#111827]",
        destructive:
          "bg-[#111827] text-[#FBBF24] shadow-sm hover:bg-[#111827]/90 border border-[#111827]",
        outline:
          "border border-[#111827]/30 bg-white text-[#111827] shadow-sm hover:bg-[#F5F5F4] hover:border-[#10B981] hover:text-[#111827]",
        secondary:
          "bg-[#10B981] text-[#111827] font-bold shadow-sm hover:bg-[#059669] border border-[#10B981]",
        ghost: "hover:bg-[#F5F5F4] text-[#111827] hover:text-[#111827]",
        link: "text-[#111827] hover:text-[#10B981] underline-offset-4 hover:underline",
        glow: "bg-[#111827] text-[#FBBF24] shadow-md shadow-[#111827]/25 hover:bg-[#111827]/90 border border-[#10B981]/50",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-6 text-sm font-bold tracking-tight",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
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

export { Button, buttonVariants };
