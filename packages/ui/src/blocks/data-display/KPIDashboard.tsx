import * as React from "react";
import { MetricCard, MetricCardProps } from "../dashboard/MetricCard";
import { ChartCard } from "./ChartCard";
import { cn } from "@/lib/utils";

export interface KPIDashboardWidget {
  id: string;
  type: "metric" | "chart";
  colSpan?: number;
  rowSpan?: number;
  component: React.ReactNode;
}

export interface KPIDashboardProps extends React.HTMLAttributes<HTMLDivElement> {
  widgets: KPIDashboardWidget[];
  columns?: number;
  gap?: number;
  className?: string;
}

export const KPIDashboard = React.forwardRef<HTMLDivElement, KPIDashboardProps>(
  (
    {
      widgets,
      columns = 4,
      gap = 4,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      >
        <div
          className="grid w-full"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gap: `${gap * 0.25}rem`,
          }}
        >
          {widgets.map((widget) => (
            <div
              key={widget.id}
              style={{
                gridColumn: widget.colSpan ? `span ${widget.colSpan}` : "span 1",
                gridRow: widget.rowSpan ? `span ${widget.rowSpan}` : "span 1",
              }}
            >
              {widget.component}
            </div>
          ))}
        </div>
      </div>
    );
  }
);

KPIDashboard.displayName = "KPIDashboard";

