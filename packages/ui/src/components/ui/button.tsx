import * as React from "react";
import { Slot } from "./slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        success: "bg-success text-success-foreground hover:bg-success/90",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90",
        info: "bg-info text-info-foreground hover:bg-info/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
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
          return "border-b-2 border-primary text-primary";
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
