import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface QuickStat {
  id: string;
  label: string;
  value: string | number;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface QuickStatsProps extends React.HTMLAttributes<HTMLDivElement> {
  stats: QuickStat[];
  variant?: "default" | "compact" | "detailed";
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export const QuickStats = React.forwardRef<HTMLDivElement, QuickStatsProps>(
  (
    {
      stats,
      variant = "default",
      orientation = "horizontal",
      className,
      ...props
    },
    ref
  ) => {
    const isCompact = variant === "compact";
    const isDetailed = variant === "detailed";
    const isVertical = orientation === "vertical";

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardContent className={cn(
          isVertical ? "flex flex-col gap-4 p-4" : "flex flex-row divide-x divide-border p-0",
          isCompact && "p-2"
        )}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className={cn(
                  "flex items-center gap-3",
                  isVertical ? "w-full" : "flex-1 px-4 py-4",
                  isCompact && "px-2 py-2",
                  index === 0 && !isVertical && "pl-0",
                  index === stats.length - 1 && !isVertical && "pr-0"
                )}
              >
                {Icon && (
                  <div className={cn(
                    "flex-shrink-0 rounded-full bg-muted p-2",
                    isCompact && "p-1.5"
                  )}>
                    <Icon className={cn(
                      "text-muted-foreground",
                      isCompact ? "h-3 w-3" : "h-4 w-4"
                    )} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    "font-semibold text-foreground",
                    isCompact ? "text-sm" : isDetailed ? "text-lg" : "text-base"
                  )}>
                    {stat.value}
                  </div>
                  <div className={cn(
                    "text-muted-foreground",
                    isCompact ? "text-xs" : "text-sm"
                  )}>
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    );
  }
);

QuickStats.displayName = "QuickStats";

