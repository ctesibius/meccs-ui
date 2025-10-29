import * as React from "react";

import { cn } from "@/lib/utils";

interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
    <div
      ref={ref}
      role={decorative ? "none" : "separator"}
      aria-orientation={orientation}
      className={cn(
        "shrink-0 bg-border relative",
        orientation === "horizontal"
          ? "h-[1px] w-full"
          : "h-full w-[1px]",
        // Fading effect using mask
        orientation === "horizontal"
          ? "bg-gradient-to-r from-transparent via-border to-transparent"
          : "bg-gradient-to-b from-transparent via-border to-transparent",
        className
      )}
      {...props}
    />
  )
);
Separator.displayName = "Separator";

export { Separator };
export type { SeparatorProps };
