import * as React from "react";
import { cn } from "@/lib/utils";

function Input({
  className,
  size,
  ...props
}: React.ComponentProps<"input"> & {
  size?: "sm" | "default" | "lg"
}) {
  const inputSize = size ?? "default";
  return (
    <span
      data-slot="input-control"
      className={cn(
        "relative inline-flex w-full rounded-lg border border-input bg-background bg-clip-padding",
        // 3D Raised Effect: Enhanced outer shadow for raised container appearance
        "shadow-md",
        "not-has-disabled:has-not-[:focus]:has-not-[:focus-visible]:not-has-aria-invalid:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]",
        // Focus state: More raised with enhanced shadow and border glow (matching icon glow)
        // Use both :focus and :focus-visible to ensure it works when typing
        "has-[:focus]:shadow-lg has-[:focus-visible]:shadow-lg",
        "has-[:focus]:border-primary/80 has-[:focus-visible]:border-primary/80",
        // Enhanced border glow matching icon glow effect (40% opacity like icons)
        "has-[:focus]:shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--primary)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--primary)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
        "has-[:focus-visible]:shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--primary)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--primary)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
        "has-[:focus]:ring-[4px] has-[:focus]:ring-primary/30 has-[:focus-visible]:ring-[4px] has-[:focus-visible]:ring-primary/30",
        // Dark mode adjustments
        "dark:bg-input/32 dark:not-in-data-[slot=group]:bg-clip-border",
        "dark:not-has-disabled:has-not-[:focus]:has-not-[:focus-visible]:not-has-aria-invalid:shadow-[0_2px_4px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.2)]",
        // Error states with glow (matching icon glow intensity)
        "has-aria-invalid:border-destructive/36",
        "has-[:focus]:has-aria-invalid:border-destructive/80 has-[:focus-visible]:has-aria-invalid:border-destructive/80",
        "has-[:focus]:has-aria-invalid:ring-destructive/30 has-[:focus-visible]:has-aria-invalid:ring-destructive/30",
        "has-[:focus]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
        "has-[:focus-visible]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
        "dark:has-aria-invalid:ring-destructive/24",
        // Disabled state
        "has-disabled:opacity-64",
        "has-disabled:shadow-none",
        // Transitions
        "transition-all duration-200 ease-in-out",
        "ring-ring/24",
        className
      )}
    >
      <input
        data-slot="input"
        className={cn(
          "w-full min-w-0 rounded-[inherit] outline-none placeholder:text-muted-foreground/64 text-sm relative z-10",
          // Depth effect: Inset shadow on the typing area
          "bg-background/50",
          "shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),inset_0_1px_2px_rgba(0,0,0,0.04)]",
          "dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(0,0,0,0.2)]",
          // Focus state: Enhanced depth when active
          "focus-visible:shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(0,0,0,0.06),inset_0_0_8px_color-mix(in_oklch,var(--primary)_10%,transparent)]",
          "px-3 py-1.5",
          inputSize === "sm" && "px-2.5 py-1 text-xs",
          inputSize === "lg" && "px-3 py-2",
          props.type === "search" &&
            "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
          props.type === "file" &&
            "text-muted-foreground file:me-3 file:rounded-md file:border file:border-input file:bg-background file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-foreground file:shadow-xs file:transition-colors file:hover:bg-accent file:cursor-pointer disabled:file:cursor-not-allowed"
        )}
        {...props}
      />
    </span>
  )
}

export { Input };
