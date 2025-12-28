import * as React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart } from "@/components/ui/line-chart";
import { cn } from "@/lib/utils";

export interface MetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string | number;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  trend?: "up" | "down" | "neutral";
  change?: string | number;
  variant?: "default" | "primary" | "success" | "warning" | "destructive" | "info";
  sparklineData?: Array<{ date: string; value: number }>;
  isLoading?: boolean;
  error?: string;
  onClick?: () => void;
  className?: string;
}

export const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  (
    {
      value,
      label,
      icon: Icon,
      trend,
      change,
      variant = "default",
      sparklineData,
      isLoading = false,
      error,
      onClick,
      className,
      ...props
    },
    ref
  ) => {
    const getTrendIcon = () => {
      if (trend === "up") return <TrendingUp className="h-4 w-4" />;
      if (trend === "down") return <TrendingDown className="h-4 w-4" />;
      return <Minus className="h-4 w-4" />;
    };

    const getTrendColor = () => {
      if (trend === "up") return "text-success";
      if (trend === "down") return "text-destructive";
      return "text-muted-foreground";
    };

    const getVariantStyles = () => {
      switch (variant) {
        case "primary":
          return "border-primary/20 bg-primary/5";
        case "success":
          return "border-success/20 bg-success/5";
        case "warning":
          return "border-warning/20 bg-warning/5";
        case "destructive":
          return "border-destructive/20 bg-destructive/5";
        case "info":
          return "border-info/20 bg-info/5";
        default:
          return "";
      }
    };

    return (
      <Card
        ref={ref}
        className={cn(
          "relative overflow-hidden transition-all hover:shadow-md",
          onClick && "cursor-pointer",
          getVariantStyles(),
          className
        )}
        onClick={onClick}
        {...props}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {label}
          </CardTitle>
          {Icon && (
            <div
              className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center",
                variant === "primary" && "bg-primary/10 text-primary",
                variant === "success" && "bg-success/10 text-success",
                variant === "warning" && "bg-warning/10 text-warning",
                variant === "destructive" && "bg-destructive/10 text-destructive",
                variant === "info" && "bg-info/10 text-info",
                variant === "default" && "bg-muted text-muted-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
            </div>
          )}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <div className="h-8 w-24 bg-muted animate-pulse rounded" />
              {change && <div className="h-4 w-16 bg-muted animate-pulse rounded" />}
            </div>
          ) : error ? (
            <div className="text-sm text-destructive">{error}</div>
          ) : (
            <>
              <div className="text-2xl font-bold">{value}</div>
              {trend && change !== undefined && (
                <div className={cn("flex items-center gap-1 text-xs mt-1", getTrendColor())}>
                  {getTrendIcon()}
                  <span>{change}</span>
                </div>
              )}
              {sparklineData && sparklineData.length > 0 && (
                <div className="mt-4 h-12 w-full">
                  <LineChart
                    data={sparklineData}
                    index="date"
                    categories={["value"]}
                    valueFormatter={(value) => value.toString()}
                    showLegend={false}
                    showXAxis={false}
                    showYAxis={false}
                    showGridLines={false}
                    showTooltip={false}
                    className="h-12 w-full !min-h-0"
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    );
  }
);

MetricCard.displayName = "MetricCard";

