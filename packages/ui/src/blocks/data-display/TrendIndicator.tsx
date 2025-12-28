import * as React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { LineChart } from "@/components/ui/line-chart";
import { cn } from "@/lib/utils";

export interface TrendIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  previousValue: number;
  format?: (value: number) => string;
  showSparkline?: boolean;
  sparklineData?: Array<{ date: string; value: number }>;
  period?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const TrendIndicator = React.forwardRef<HTMLDivElement, TrendIndicatorProps>(
  (
    {
      value,
      previousValue,
      format = (value) => value.toLocaleString(),
      showSparkline = false,
      sparklineData,
      period = "period",
      size = "md",
      className,
      ...props
    },
    ref
  ) => {
    const change = value - previousValue;
    const changePercent = previousValue !== 0 ? ((change / previousValue) * 100) : 0;
    const isPositive = change >= 0;
    const isNeutral = change === 0;

    const getTrendIcon = () => {
      if (isPositive) return <TrendingUp className="h-4 w-4" />;
      if (!isNeutral) return <TrendingDown className="h-4 w-4" />;
      return <Minus className="h-4 w-4" />;
    };

    const getTrendColor = () => {
      if (isPositive) return "text-success";
      if (!isNeutral) return "text-destructive";
      return "text-muted-foreground";
    };

    const sizeClasses = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    };

    return (
      <div
        ref={ref}
        className={cn("flex items-center gap-3", className)}
        {...props}
      >
        <div className={cn("flex items-center gap-1 font-semibold", sizeClasses[size], getTrendColor())}>
          {getTrendIcon()}
          <span>
            {isPositive ? "+" : ""}
            {changePercent.toFixed(1)}%
          </span>
        </div>
        <div className="text-sm text-muted-foreground">
          vs previous {period}
        </div>
        {showSparkline && sparklineData && sparklineData.length > 0 && (
          <div className="ml-auto h-8 w-24">
            <LineChart
              data={sparklineData}
              index="date"
              categories={["value"]}
              valueFormatter={format}
              showLegend={false}
              showXAxis={false}
              showYAxis={false}
              showGridLines={false}
              className="h-full"
            />
          </div>
        )}
      </div>
    );
  }
);

TrendIndicator.displayName = "TrendIndicator";

