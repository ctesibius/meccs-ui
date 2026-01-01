import * as React from "react";
import { Slot } from "./slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium leading-normal text-center cursor-pointer select-none touch-manipulation transition-[color,background-color,border-color,box-shadow] duration-150 ease-in-out focus:outline-0 focus-visible:outline-0 disabled:pointer-events-none disabled:opacity-65 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground border border-primary",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-primary/90 hover:border-primary/90",
          "focus:bg-primary/80 focus:border-primary/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--primary)_50%,transparent)]",
          "active:bg-primary/75 active:border-primary/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "active:focus:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125),0_0_0_0.2rem_color-mix(in_oklch,var(--primary)_50%,transparent)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        destructive: [
          "bg-destructive text-destructive-foreground border border-destructive",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-destructive/90 hover:border-destructive/90",
          "focus:bg-destructive/80 focus:border-destructive/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--destructive)_50%,transparent)]",
          "active:bg-destructive/75 active:border-destructive/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "active:focus:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125),0_0_0_0.2rem_color-mix(in_oklch,var(--destructive)_50%,transparent)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        success: [
          "bg-success text-success-foreground border border-success",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-success/90 hover:border-success/90",
          "focus:bg-success/80 focus:border-success/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--success)_50%,transparent)]",
          "active:bg-success/75 active:border-success/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "active:focus:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125),0_0_0_0.2rem_color-mix(in_oklch,var(--success)_50%,transparent)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        warning: [
          "bg-warning text-warning-foreground border border-warning",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-warning/90 hover:border-warning/90",
          "focus:bg-warning/80 focus:border-warning/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--warning)_50%,transparent)]",
          "active:bg-warning/75 active:border-warning/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "active:focus:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125),0_0_0_0.2rem_color-mix(in_oklch,var(--warning)_50%,transparent)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        info: [
          "bg-info text-info-foreground border border-info",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-info/90 hover:border-info/90",
          "focus:bg-info/80 focus:border-info/80 focus:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075),0_0_0_0.2rem_color-mix(in_oklch,var(--info)_50%,transparent)]",
          "active:bg-info/75 active:border-info/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "active:focus:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125),0_0_0_0.2rem_color-mix(in_oklch,var(--info)_50%,transparent)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        outline: [
          "border border-border bg-background text-foreground",
          "shadow-sm",
          "hover:bg-muted hover:text-primary hover:[&_svg]:text-primary",
          "focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:text-primary focus:[&_svg]:text-primary",
          "active:bg-muted/80 active:text-primary active:[&_svg]:text-primary",
        ],
        secondary: [
          "bg-secondary text-secondary-foreground border border-secondary",
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
          "hover:bg-secondary/90 hover:border-secondary/90",
          "focus:bg-secondary/80 focus:border-secondary/80",
          "active:bg-secondary/75 active:border-secondary/75 active:bg-none active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
          "disabled:bg-none disabled:shadow-none",
        ],
        ghost: [
          "hover:bg-accent hover:text-accent-foreground border border-transparent shadow-none",
        ],
        link: [
          "text-primary underline-offset-4 hover:underline border-0 shadow-none",
        ],
      },
      size: {
        default: "px-4 py-2 rounded-lg",
        sm: "px-3 py-1.5 rounded-lg text-sm",
        lg: "px-8 py-3 rounded-lg",
        icon: "h-10 w-10 rounded-lg p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  active?: boolean;
  activeVariant?: "primary" | "accent" | "underline" | "badge" | "soft" | "muted" | "custom";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, isLoading, leftIcon, rightIcon, active, activeVariant = "primary", children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    // Get active state classes based on variant
    const getActiveClasses = () => {
      if (!active) return "";

      switch (activeVariant) {
        case "primary":
          return "bg-primary text-primary-foreground hover:bg-primary/90";
        case "accent":
          return "bg-accent text-accent-foreground hover:bg-accent/90";
        case "soft":
          return "bg-accent/20 text-accent-foreground hover:bg-accent/30";
        case "muted":
          return "bg-muted text-foreground hover:bg-muted/80";
        case "underline":
          return "border-b-2 border-primary";
        case "badge":
          return "bg-primary text-primary-foreground hover:bg-primary/90 rounded-full";
        case "custom":
          return ""; // Let custom className handle it
        default:
          return "bg-primary text-primary-foreground hover:bg-primary/90";
      }
    };

    // If loading, show spinner
    if (isLoading) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          disabled={true}
          {...props}
        >
          <Loader2 className="h-4 w-4 animate-spin" />
          {children}
        </Comp>
      );
    }

    // Render with icons and active state
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size }),
          getActiveClasses(),
          (active && activeVariant === "underline") && "pb-3", // Add padding for underline
          (active && (activeVariant === "underline" || activeVariant === "badge")) && "relative", // Add relative for absolute positioned elements
          className
        )}
        ref={ref}
        {...props}
      >
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
        {/* Underline indicator */}
        {active && activeVariant === "underline" && (
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        )}
        {/* Badge indicator */}
        {active && activeVariant === "badge" && (
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full" />
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
