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
        "relative inline-flex w-full rounded-lg border border-input bg-background bg-clip-padding shadow-xs ring-ring/24 transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-has-disabled:has-not-focus-visible:not-has-aria-invalid:before:shadow-[0_1px_rgba(0,0,0,0.04)] has-focus-visible:border-ring has-focus-visible:ring-[3px] has-disabled:opacity-64 has-aria-invalid:border-destructive/36 has-focus-visible:has-aria-invalid:border-destructive/64 has-focus-visible:has-aria-invalid:ring-destructive/16 dark:bg-input/32 dark:not-in-data-[slot=group]:bg-clip-border dark:not-has-disabled:has-not-focus-visible:not-has-aria-invalid:before:shadow-[0_-1px_rgba(255,255,255,0.08)] dark:has-aria-invalid:ring-destructive/24 [&:has(:disabled,:focus-visible,[aria-invalid])]:shadow-none",
        className
      )}
    >
      <input
        data-slot="input"
        className={cn(
          "w-full min-w-0 rounded-[inherit] outline-none placeholder:text-muted-foreground/64 text-sm",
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
