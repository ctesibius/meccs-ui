"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  ChartColorToken,
  getColorValue,
  getDefaultChartColors,
} from "@/lib/chartUtils";
import { useTheme } from "@/hooks/use-theme";

export type Bar<T> = T & {
  key?: string;
  href?: string;
  value: number;
  name: string;
  color?: ChartColorToken;
};

interface BarListProps<T = unknown> extends React.HTMLAttributes<HTMLDivElement> {
  data: Bar<T>[];
  valueFormatter?: (value: number) => string;
  showAnimation?: boolean;
  onValueChange?: (payload: Bar<T>) => void;
  sortOrder?: "ascending" | "descending" | "none";
  showPercentage?: boolean;
  color?: ChartColorToken;
}

function BarListInner<T>(
  {
    data = [],
    valueFormatter = (value) => value.toString(),
    showAnimation = false,
    onValueChange,
    sortOrder = "descending",
    className,
    showPercentage = false,
    color,
    ...props
  }: BarListProps<T>,
  forwardedRef: React.ForwardedRef<HTMLDivElement>
) {
  const Component = onValueChange ? "button" : "div";
  const sortedData = React.useMemo(() => {
    if (sortOrder === "none") {
      return data;
    }
    return [...data].sort((a, b) => {
      return sortOrder === "ascending" ? a.value - b.value : b.value - a.value;
    });
  }, [data, sortOrder]);

  const maxValue = React.useMemo(() => {
    return Math.max(...sortedData.map((item) => item.value), 0);
  }, [sortedData]);

  // Track theme changes to recalculate dynamic colors
  const theme = useTheme();

  const palette = React.useMemo(
    () => getDefaultChartColors(sortedData.map((item) => item.name)),
    [sortedData, theme]
  );

  const widths = React.useMemo(() => {
    return sortedData.map((item) =>
      item.value === 0 ? 0 : Math.max((item.value / maxValue) * 100, 2)
    );
  }, [sortedData, maxValue]);

  const rowHeight = "h-8";

  return (
    <div
      ref={forwardedRef}
      className={cn("space-y-1", className)}
      aria-sort={sortOrder}
      {...props}
    >
      {sortedData.map((item, index) => {
        const itemColor =
          item.color || color || palette[index] || "var(--primary)";
        const colorValue = getColorValue(itemColor);

        const percentage =
          maxValue > 0 ? ((item.value / maxValue) * 100).toFixed(0) : "0";

        return (
          <Component
            key={item.key ?? item.name}
            onClick={() => {
              onValueChange?.(item);
            }}
            className={cn(
              "chart-group w-full rounded transition-all",
              onValueChange
                ? [
                    "chart-interactive focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                  ]
                : "chart-static"
            )}
            style={
              showAnimation
                ? {
                    animationDelay: `${index * 50}ms`,
                  }
                : undefined
            }
          >
            <div
              className={cn(
                "relative flex items-center rounded transition-all overflow-hidden",
                rowHeight,
                {
                  "mb-0": index === sortedData.length - 1,
                  "duration-500": showAnimation,
                }
              )}
              style={{
                width: `${widths[index]}%`,
                minWidth: widths[index] > 0 ? "2%" : "0",
              }}
            >
              <div
                className="absolute inset-0 rounded border chart-border chart-glow chart-element"
                style={{
                  backgroundColor: colorValue || "var(--primary)",
                  borderColor: colorValue || "var(--primary)",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  color: colorValue || "var(--primary)",
                  pointerEvents: "none",
                  // Ensure base opacity is applied (chart-element sets it to 0.55)
                }}
              />
              <div className="relative flex items-center justify-between w-full px-2 text-xs">
                <span className="font-medium text-foreground truncate">
                  {item.name}
                </span>
                <div className="flex items-center gap-2 ml-2">
                  {showPercentage && (
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {percentage}%
                    </span>
                  )}
                  <span className="font-medium text-foreground tabular-nums whitespace-nowrap">
                    {valueFormatter(item.value)}
                  </span>
                </div>
              </div>
            </div>
          </Component>
        );
      })}
    </div>
  );
}

const BarList = React.forwardRef(BarListInner) as <T>(
  p: BarListProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => ReturnType<typeof BarListInner>;

// @ts-ignore - forwardRef typing issue
BarList.displayName = "BarList";

export { BarList, type BarListProps };
