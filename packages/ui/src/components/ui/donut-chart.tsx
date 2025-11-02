"use client";

import * as React from "react";
import {
  Cell,
  Pie,
  PieChart as RechartsPieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  ChartColorToken,
  constructCategoryColors,
  getColorValue,
  isNotNil,
} from "@/lib/chartUtils";
import { getComputedColor } from "@/lib/resolveCssVar";
import { useTheme } from "@/hooks/use-theme";

type BaseEventProps = {
  eventType: "sector";
  categoryClicked: string;
  [key: string]: number | string;
};

export type DonutChartEventProps = BaseEventProps | null | undefined;

interface DonutChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: Record<string, any>[];
  category: string;
  value: string;
  colors?: ChartColorToken[];
  variant?: "donut" | "pie";
  valueFormatter?: (value: number) => string;
  label?: string;
  showLabel?: boolean;
  showTooltip?: boolean;
  onValueChange?: (value: DonutChartEventProps) => void;
  innerRadius?: number;
}

const DonutChart = React.forwardRef<HTMLDivElement, DonutChartProps>(
  (props, ref) => {
    const {
      data = [],
      value,
      category,
      colors,
      variant = "donut",
      valueFormatter = (value: number) => value.toString(),
      label,
      showLabel = false,
      showTooltip = true,
      onValueChange,
      className,
      innerRadius,
      ...other
    } = props;

    // Validate props
    if (!data || !Array.isArray(data) || data.length === 0) {
      console.warn('[DonutChart] No data provided or data is empty');
      return null;
    }

    if (!category || typeof category !== 'string') {
      console.warn('[DonutChart] Invalid category prop');
      return null;
    }

    if (!value || typeof value !== 'string') {
      console.warn('[DonutChart] Invalid value prop');
      return null;
    }

    const [activeIndex, setActiveIndex] = React.useState<number | undefined>(
      undefined
    );
    const isDonut = variant === "donut";
    const defaultInnerRadius = innerRadius ?? (isDonut ? 75 : 0);

    // Track theme changes to recalculate dynamic colors
    const theme = useTheme();

    const categories = React.useMemo(
      () =>
        Array.from(new Set(data.map((item) => String(item[category])))),
      [data, category]
    );
    const categoryColors = React.useMemo(
      () => constructCategoryColors(categories, colors),
      [categories, colors, theme]
    );

    const handleShapeClick = (
      data: any,
      index: number,
      event: React.MouseEvent
    ) => {
      event.stopPropagation();
      if (!onValueChange) return;

      if (activeIndex === index) {
        setActiveIndex(undefined);
        onValueChange(null);
      } else {
        setActiveIndex(index);
        onValueChange({
          eventType: "sector",
          categoryClicked: data.payload[category],
          ...data.payload,
        });
      }
    };

    const totalValue = data.reduce((sum, item) => sum + (item[value] || 0), 0);

    return (
      <div
        ref={ref}
        className={cn("h-40 w-40 relative", className)}
        {...other}
      >
        <ResponsiveContainer width="100%" height="100%">
          <RechartsPieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={
                showLabel
                  ? (entry: any) => {
                      const percent =
                        totalValue > 0
                          ? ((entry[value] / totalValue) * 100).toFixed(0)
                          : "0";
                      return `${percent}%`;
                    }
                  : false
              }
              outerRadius={80}
              innerRadius={defaultInnerRadius}
              dataKey={value}
              nameKey={category}
              onClick={handleShapeClick}
            >
              {data.map((entry, index) => {
                const categoryValue = String(entry[category]);
                const color = categoryColors.get(categoryValue);
                const colorValue = color ? getColorValue(color) : "var(--primary)";
                const computedColor = getComputedColor(colorValue);
                const computedBackground = getComputedColor("var(--background)");
                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={computedColor}
                    stroke={computedBackground}
                    strokeWidth={2}
                    style={{
                      opacity:
                        activeIndex !== undefined && activeIndex !== index
                          ? 0.3
                          : 1,
                      cursor: onValueChange ? "pointer" : "default",
                    }}
                  />
                );
              })}
            </Pie>
            <Tooltip
              wrapperStyle={{ outline: "none" }}
              content={
                showTooltip
                  ? ({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const entry = payload[0];
                        return (
                          <div className="rounded-lg border border-border bg-background px-3 py-2 shadow-lg text-xs">
                            <div className="flex items-center gap-2 mb-1">
                              <div
                                className="h-2 w-2 rounded-full"
                                style={{
                                  backgroundColor: entry.payload?.fill,
                                }}
                              />
                              <span className="font-medium text-foreground">
                                {entry.payload?.[category]}
                              </span>
                            </div>
                            <div className="font-medium text-foreground tabular-nums">
                              {valueFormatter(typeof entry.value === 'number' ? entry.value : 0)}
                            </div>
                            {totalValue > 0 && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {(
                                  ((typeof entry.value === 'number' ? entry.value : 0) / totalValue) *
                                  100
                                ).toFixed(1)}
                                %
                              </div>
                            )}
                          </div>
                        );
                      }
                      return null;
                    }
                  : undefined
              }
            />
          </RechartsPieChart>
        </ResponsiveContainer>
        {isDonut && label && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {label}
              </div>
              {totalValue > 0 && (
                <div className="text-xs text-muted-foreground">
                  {valueFormatter(totalValue)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

DonutChart.displayName = "DonutChart";

export { DonutChart };
