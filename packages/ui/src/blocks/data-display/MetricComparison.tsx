import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { LineChart } from "@/components/ui/line-chart";
import { cn } from "@/lib/utils";

export interface MetricComparisonProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  current: number;
  previous: number;
  format?: (value: number) => string;
  showChart?: boolean;
  chartData?: Array<{ date: string; current: number; previous: number }>;
  className?: string;
}

export const MetricComparison = React.forwardRef<HTMLDivElement, MetricComparisonProps>(
  (
    {
      label,
      current,
      previous,
      format = (value) => value.toLocaleString(),
      showChart = false,
      chartData,
      className,
      ...props
    },
    ref
  ) => {
    const change = current - previous;
    const changePercent = previous !== 0 ? ((change / previous) * 100) : 0;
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

    return (
      <Card ref={ref} className={cn("overflow-hidden", className)} {...props}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {label}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-2xl font-bold">{format(current)}</div>
              <div className="text-sm text-muted-foreground mt-1">
                Previous: {format(previous)}
              </div>
            </div>
            <div className={cn("flex items-center gap-1 text-sm font-medium", getTrendColor())}>
              {getTrendIcon()}
              <span>
                {isPositive ? "+" : ""}
                {changePercent.toFixed(1)}%
              </span>
            </div>
          </div>
          {showChart && chartData && chartData.length > 0 && (
            <div className="h-32 w-full mt-4 overflow-hidden">
              <LineChart
                data={chartData}
                index="date"
                categories={["current", "previous"]}
                valueFormatter={format}
                showLegend={true}
                showXAxis={true}
                showYAxis={false}
                showGridLines={true}
                className="h-32 w-full !min-h-0"
              />
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

MetricComparison.displayName = "MetricComparison";

