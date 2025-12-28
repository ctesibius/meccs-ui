/**
 * @deprecated This component has been moved to blocks.
 * This file is kept for reference only and will be removed in a future version.
 */

import * as React from "react";
import { cn } from "@/lib/utils";

// Fieldset Root Component
function Fieldset({
  className,
  ...props
}: React.FieldsetHTMLAttributes<HTMLFieldSetElement>) {
  return (
    <fieldset
      data-slot="fieldset"
      className={cn(
        "space-y-4 border border-border rounded-lg p-4",
        className
      )}
      {...props}
    />
  )
}

// Fieldset Legend Component
function FieldsetLegend({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLLegendElement>) {
  return (
    <legend
      data-slot="fieldset-legend"
      className={cn(
        "text-sm font-medium text-foreground px-2",
        className
      )}
      {...props}
    >
      {children}
    </legend>
  )
}

export { Fieldset, FieldsetLegend };
