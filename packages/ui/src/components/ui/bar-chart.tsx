"use client";

import * as React from "react";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Label,
  Legend as RechartsLegend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AxisDomain } from "recharts/types/util/types";
import { cn } from "@/lib/utils";
import {
  ChartColorToken,
  constructCategoryColors,
  getColorValue,
  getYAxisDomain,
} from "@/lib/chartUtils";
import { getComputedColor } from "@/lib/resolveCssVar";
import { useTheme } from "@/hooks/use-theme";

type BaseEventProps = {
  eventType: "category";
  categoryClicked: string;
  [key: string]: number | string;
};

export type BarChartEventProps = BaseEventProps | null | undefined;

interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: Record<string, any>[];
  index: string;
  categories: string[];
  colors?: ChartColorToken[];
  valueFormatter?: (value: number) => string;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showGridLines?: boolean;
  yAxisWidth?: number;
  showTooltip?: boolean;
  showLegend?: boolean;
  autoMinValue?: boolean;
  minValue?: number;
  maxValue?: number;
  allowDecimals?: boolean;
  onValueChange?: (value: BarChartEventProps) => void;
  layout?: "vertical" | "horizontal";
  stack?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  (props, ref) => {
    const {
      data = [],
      categories = [],
      index,
      colors,
      valueFormatter = (value: number) => value.toString(),
      showXAxis = true,
      showYAxis = true,
      showGridLines = true,
      yAxisWidth = 56,
      showTooltip = true,
      showLegend = true,
      autoMinValue = false,
      minValue,
      maxValue,
      allowDecimals = true,
      className,
      onValueChange,
      layout = "vertical",
      stack = false,
      xAxisLabel,
      yAxisLabel,
      ...other
    } = props;

    // Validate props
    if (!data || !Array.isArray(data) || data.length === 0) {
      console.warn('[BarChart] No data provided or data is empty');
      return null;
    }

    if (!categories || categories.length === 0) {
      console.warn('[BarChart] No categories provided');
      return null;
    }

    if (!index || typeof index !== 'string') {
      console.warn('[BarChart] Invalid index prop');
      return null;
    }

    // Track theme changes to recalculate dynamic colors
    const theme = useTheme();

    // Resolve category colors, auto-generating a palette when colors are not provided
    // Include theme in dependencies so colors are recalculated when theme changes
    const categoryColors = React.useMemo(
      () => constructCategoryColors(categories, colors),
      [categories, colors, theme]
    );
    const valueDomain = getYAxisDomain(autoMinValue, minValue, maxValue);
    const hasOnValueChange = !!onValueChange;
    const [activeCategory, setActiveCategory] = React.useState<string | undefined>(undefined);
    const [hoveredCategory, setHoveredCategory] = React.useState<string | undefined>(undefined);
    const [resolvedColors, setResolvedColors] = React.useState<Record<string, string>>({});

    // Resolve colors after mount to ensure CSS variables are available
    // Also recalculate when theme changes
    React.useEffect(() => {
      if (typeof window === "undefined") return;

      const resolved: Record<string, string> = {};
      categories.forEach((category) => {
        const color = categoryColors.get(category);
        const colorValue = color ? getColorValue(color) : "var(--primary)";
        resolved[category] = getComputedColor(colorValue);
      });
      setResolvedColors(resolved);
    }, [categories, categoryColors, theme]);

    function onCategoryClick(dataKey: string) {
      if (!hasOnValueChange) return;

      if (dataKey === activeCategory) {
        setActiveCategory(undefined);
        onValueChange?.(null);
      } else {
        setActiveCategory(dataKey);
        onValueChange?.({
          eventType: "category",
          categoryClicked: dataKey,
        });
      }
    }

    function handleBarClick(category: string) {
      return (data: any, index: number, event: React.MouseEvent) => {
        event.stopPropagation?.();
        onCategoryClick(category);
      };
    }

    const isVerticalChart = layout === "vertical";
    const chartLayout = isVerticalChart ? "horizontal" : "vertical";
    const chartUniqueId = React.useId();
    const glowFilterId = `${chartUniqueId}-bar-glow`;

    const getBarRadiusForIndex = React.useCallback(
      (categoryIndex: number): [number, number, number, number] => {
        if (stack && categoryIndex !== categories.length - 1) {
          return [0, 0, 0, 0] as [number, number, number, number];
        }
        return (isVerticalChart ? [4, 4, 0, 0] : [0, 4, 4, 0]) as [
          number,
          number,
          number,
          number
        ];
      },
      [categories.length, isVerticalChart, stack]
    );
    const highlightRenderer = React.useCallback(
      (
        resolvedColor: string,
        barRadius: [number, number, number, number],
        category: string
      ) => {
        const glowUrl = `url(#${glowFilterId})`;
        const isHovered = hoveredCategory === category;
        const shouldGlow = isHovered;

        if (stack) {
          return (barProps: any) => {
            const { width, height } = barProps;
            if (width <= 0 || height <= 0) {
              return null;
            }
            return (
              <Rectangle
                {...barProps}
                radius={barRadius}
                fill={resolvedColor}
                fillOpacity={0.55}
                stroke={resolvedColor}
                strokeOpacity={1}
                strokeWidth={1}
                filter={shouldGlow ? glowUrl : undefined}
              />
            );
          };
        }
        const accentSize = 6;
        return (barProps: any) => {
          const { x, y, width, height } = barProps;
          if (width <= 0 || height <= 0) {
            return null;
          }
          const highlightSize = Math.min(
            isVerticalChart ? height : width,
            accentSize
          );
          const baseRadius = barRadius;
          const accentRadius: [number, number, number, number] = isVerticalChart
            ? [baseRadius[0], baseRadius[1], 0, 0]
            : [0, baseRadius[1], baseRadius[2], 0];
          const accentRectProps = isVerticalChart
            ? {
                x,
                y,
                width,
                height: highlightSize,
              }
            : {
                x: x + width - highlightSize,
                y,
                width: highlightSize,
                height,
              };

          return (
            <g>
              <Rectangle
                {...barProps}
                radius={baseRadius}
                fill={resolvedColor}
                fillOpacity={0.45}
                stroke={resolvedColor}
                strokeOpacity={1}
                strokeWidth={1}
                filter={shouldGlow ? glowUrl : undefined}
              />
              <Rectangle
                {...barProps}
                {...accentRectProps}
                radius={accentRadius}
                fill={resolvedColor}
                stroke={resolvedColor}
                strokeWidth={0}
                filter={shouldGlow ? glowUrl : undefined}
              />
            </g>
          );
        };
      },
      [glowFilterId, isVerticalChart, stack, hoveredCategory]
    );

    return (
      <div ref={ref} className={cn("h-80 w-full min-h-[320px]", className)} {...other}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            data={data}
            layout={chartLayout}
            onClick={
              hasOnValueChange && activeCategory
                ? () => {
                    setActiveCategory(undefined);
                    onValueChange?.(null);
                  }
                : undefined
            }
            margin={{
              bottom: xAxisLabel ? 30 : 5,
              left: yAxisLabel ? 20 : 5,
              right: 5,
              top: 5,
            }}
          >
            <defs>
              <filter
                id={glowFilterId}
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
                filterUnits="objectBoundingBox"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {showGridLines ? (
              <CartesianGrid
                className={cn("stroke-border stroke-1 opacity-30")}
                horizontal={isVerticalChart}
                vertical={!isVerticalChart}
              />
            ) : null}
            <XAxis
              hide={!showXAxis}
              type={isVerticalChart ? "category" : "number"}
              dataKey={isVerticalChart ? index : undefined}
              domain={!isVerticalChart ? (valueDomain as AxisDomain) : undefined}
              tick={{ transform: isVerticalChart ? "translate(0, 6)" : undefined }}
              fill=""
              stroke=""
              className={cn("text-xs fill-muted-foreground")}
              tickLine={false}
              axisLine={false}
              tickFormatter={!isVerticalChart ? valueFormatter : undefined}
              allowDecimals={allowDecimals}
            >
              {xAxisLabel && (
                <Label
                  position="insideBottom"
                  offset={-20}
                  className="fill-foreground text-sm font-medium"
                >
                  {xAxisLabel}
                </Label>
              )}
            </XAxis>
            <YAxis
              width={yAxisWidth}
              hide={!showYAxis}
              type={isVerticalChart ? "number" : "category"}
              dataKey={!isVerticalChart ? index : undefined}
              domain={isVerticalChart ? (valueDomain as AxisDomain) : undefined}
              axisLine={false}
              tickLine={false}
              tick={{
                transform: isVerticalChart ? "translate(-3, 0)" : "translate(0, 6)",
              }}
              fill=""
              stroke=""
              className={cn("text-xs fill-muted-foreground")}
              tickFormatter={isVerticalChart ? valueFormatter : undefined}
              allowDecimals={allowDecimals}
            >
              {yAxisLabel && (
                <Label
                  position="insideLeft"
                  style={{ textAnchor: "middle" }}
                  angle={-90}
                  offset={-15}
                  className="fill-foreground text-sm font-medium"
                >
                  {yAxisLabel}
                </Label>
              )}
            </YAxis>
            <Tooltip
              wrapperStyle={{ outline: "none" }}
              isAnimationActive={true}
              animationDuration={100}
              cursor={{ fill: "var(--muted)", opacity: 0.2 }}
              content={
                showTooltip
                  ? ({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="rounded-lg border border-border bg-background px-3 py-2 shadow-lg text-xs">
                            <p className="font-medium text-foreground mb-2">
                              {label}
                            </p>
                            <div className="space-y-1">
                              {payload.map((entry: any, index: number) => {
                                const color = categoryColors.get(
                                  entry.name || entry.dataKey
                                );
                                const colorValue = color
                                  ? getColorValue(color)
                                  : entry.fill;
                                return (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between gap-4"
                                  >
                                    <div className="flex items-center gap-2">
                                      <div
                                        className="h-2 w-2 rounded-full"
                                        style={{
                                          backgroundColor: colorValue,
                                        }}
                                      />
                                      <span className="text-muted-foreground">
                                        {entry.name || entry.dataKey}
                                      </span>
                                    </div>
                                    <span className="font-medium text-foreground tabular-nums">
                                      {valueFormatter(entry.value)}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }
                  : undefined
              }
            />
            {showLegend && (
              <RechartsLegend
                verticalAlign="top"
                content={({ payload }) => {
                  if (!payload || payload.length === 0) return null;
                  return (
                    <div className="flex items-center justify-center gap-4 pt-3 pb-2">
                      {payload.map((entry: any, index: number) => {
                        const color = categoryColors.get(
                          entry.value || entry.dataKey
                        );
                        const colorValue = color
                          ? getColorValue(color)
                          : entry.color;
                        const isActive = activeCategory === (entry.value || entry.dataKey);
                        return (
                          <div
                            key={index}
                            className={cn(
                              "flex items-center gap-1.5 cursor-pointer transition-opacity",
                              isActive ? "opacity-100" : "opacity-60",
                              hasOnValueChange && "hover:opacity-100"
                            )}
                            onClick={() => {
                              if (hasOnValueChange) {
                                onCategoryClick(entry.value || entry.dataKey);
                              }
                            }}
                          >
                            <div
                              className="h-2 w-2 rounded-full"
                              style={{
                                backgroundColor: colorValue,
                              }}
                            />
                            <span className="text-xs text-muted-foreground">
                              {entry.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                }}
              />
            )}
            {categories.map((category, categoryIndex) => {
              const color = categoryColors.get(category);
              const colorValue = color ? getColorValue(color) : "var(--primary)";
              const resolvedColor = resolvedColors[category] || getComputedColor(colorValue);
              const isActive = activeCategory === category;
              const barRadius = getBarRadiusForIndex(categoryIndex);
              const renderShape = highlightRenderer(resolvedColor, barRadius, category);

              return (
                <Bar
                  key={category}
                  dataKey={category}
                  fill={resolvedColor}
                  stackId={stack ? "stack" : undefined}
                  radius={barRadius}
                  shape={renderShape}
                  onClick={hasOnValueChange ? handleBarClick(category) : undefined}
                  onMouseEnter={() => setHoveredCategory(category)}
                  onMouseLeave={() => setHoveredCategory(undefined)}
                  style={{
                    cursor: hasOnValueChange ? "pointer" : "default",
                    opacity: activeCategory && !isActive ? 0.3 : 1,
                  }}
                />
              );
            })}
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

BarChart.displayName = "BarChart";

export { BarChart };
