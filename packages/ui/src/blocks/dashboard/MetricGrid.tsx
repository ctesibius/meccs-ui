import * as React from "react";
import { MetricCard, MetricCardProps } from "./MetricCard";
import { cn } from "@/lib/utils";

export interface Metric {
  id: string;
  value: string | number;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "neutral";
  change?: string | number;
  variant?: "default" | "primary" | "success" | "warning" | "destructive" | "info";
  sparklineData?: Array<{ date: string; value: number }>;
}

export interface MetricGridProps extends React.HTMLAttributes<HTMLDivElement> {
  metrics: Metric[];
  columns?: 1 | 2 | 3 | 4;
  gap?: number;
  className?: string;
  onMetricClick?: (metric: Metric) => void;
}

export const MetricGrid = React.forwardRef<HTMLDivElement, MetricGridProps>(
  (
    {
      metrics,
      columns = 4,
      gap = 4,
      className,
      onMetricClick,
      ...props
    },
    ref
  ) => {
    const gridCols = {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    };

    return (
      <div
        ref={ref}
        className={cn("grid", gridCols[columns], `gap-${gap}`, className)}
        {...props}
      >
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            value={metric.value}
            label={metric.label}
            icon={metric.icon}
            trend={metric.trend}
            change={metric.change}
            variant={metric.variant}
            sparklineData={metric.sparklineData}
            onClick={onMetricClick ? () => onMetricClick(metric) : undefined}
          />
        ))}
      </div>
    );
  }
);

MetricGrid.displayName = "MetricGrid";

