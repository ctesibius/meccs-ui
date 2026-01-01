import * as React from "react";

import { cn } from "@/lib/utils";

// Card-specific styles - moved from index.css to keep component logic in component file
// Design tokens (--stroke-base-*, etc.) remain in index.css
// Styles are injected once on component mount to avoid duplication
const injectCardStyles = () => {
  if (typeof document === "undefined") return;

  if (!document.getElementById("card-enhanced-styles")) {
    const style = document.createElement("style");
    style.id = "card-enhanced-styles";
    style.textContent = `
      /* Enhanced Card Design - Layered shadow with semi-transparent border */
      /* Border with 50% opacity, shadow creates darker border where it overlaps (bottom area) */
      .card-enhanced {
        border: 1px solid color-mix(in oklch, var(--stroke-base-400) 50%, transparent);
        box-shadow:
          /* First layer: Darker border effect on bottom where shadow overlaps */
          0 1px 0 0 color-mix(in oklch, var(--stroke-base-500) 40%, transparent),
          /* Second layer: Main shadow for depth (matching shadow-sm direction) */
          0 1px 2px 0 oklch(0.15 0 0 / 0.05);
      }

      .dark .card-enhanced {
        border: 1px solid color-mix(in oklch, var(--stroke-base-300) 50%, transparent);
        box-shadow:
          /* First layer: Darker border effect on bottom where shadow overlaps */
          0 1px 0 0 color-mix(in oklch, var(--stroke-base-400) 40%, transparent),
          /* Second layer: Main shadow for depth (matching shadow-sm direction) */
          0 1px 2px 0 oklch(0 0 0 / 0.3);
      }
    `;
    document.head.appendChild(style);
  }
};

// Inject styles on module load (client-side only)
if (typeof window !== "undefined") {
  injectCardStyles();
}

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-lg bg-card text-card-foreground card-enhanced", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />,
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
