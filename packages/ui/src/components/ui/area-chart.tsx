"use client";

import * as React from "react";
import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  Dot,
  Label,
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
  hasOnlyOneValueForKey,
  isNotNil,
} from "@/lib/chartUtils";
import { getComputedColor } from "@/lib/resolveCssVar";
import { useTheme } from "@/hooks/use-theme";

interface ActiveDot {
  index?: number;
  dataKey?: string;
}

type BaseEventProps = {
  eventType: "dot" | "category";
  categoryClicked: string;
  [key: string]: number | string;
};

export type AreaChartEventProps = BaseEventProps | null | undefined;

interface AreaChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: Record<string, any>[];
  index: string;
  categories: string[];
  colors?: ChartColorToken[];
  valueFormatter?: (value: number) => string;
  startEndOnly?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showGridLines?: boolean;
  yAxisWidth?: number;
  intervalType?: "preserveStartEnd" | "equidistantPreserveStart";
  showTooltip?: boolean;
  showLegend?: boolean;
  autoMinValue?: boolean;
  minValue?: number;
  maxValue?: number;
  allowDecimals?: boolean;
  onValueChange?: (value: AreaChartEventProps) => void;
  tickGap?: number;
  connectNulls?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
  stack?: boolean;
  fill?: "gradient" | "solid" | "none";
}

const AreaChart = React.forwardRef<HTMLDivElement, AreaChartProps>(
  (props, ref) => {
    const {
      data = [],
      categories = [],
      index,
      colors,
      valueFormatter = (value: number) => value.toString(),
      startEndOnly = false,
      showXAxis = true,
      showYAxis = true,
      showGridLines = true,
      yAxisWidth = 56,
      intervalType = "equidistantPreserveStart",
      showTooltip = true,
      showLegend = true,
      autoMinValue = false,
      minValue,
      maxValue,
      allowDecimals = true,
      connectNulls = false,
      className,
      onValueChange,
      tickGap = 5,
      xAxisLabel,
      yAxisLabel,
      stack = false,
      fill = "gradient",
      ...other
    } = props;

    const paddingValue = !showXAxis && !showYAxis ? 0 : 20;
    const [activeDot, setActiveDot] = React.useState<ActiveDot | undefined>(
      undefined
    );
    const [activeLegend, setActiveLegend] = React.useState<string | undefined>(
      undefined
    );
    const [hoveredCategory, setHoveredCategory] = React.useState<string | undefined>(undefined);
    // Validate props
    if (!data || !Array.isArray(data) || data.length === 0) {
      console.warn('[AreaChart] No data provided or data is empty');
      return null;
    }

    if (!categories || categories.length === 0) {
      console.warn('[AreaChart] No categories provided');
      return null;
    }

    if (!index || typeof index !== 'string') {
      console.warn('[AreaChart] Invalid index prop');
      return null;
    }

    // Track theme changes to recalculate dynamic colors
    const theme = useTheme();

    const categoryColors = React.useMemo(
      () => constructCategoryColors(categories, colors),
      [categories, colors, theme]
    );
    const yAxisDomain = getYAxisDomain(autoMinValue, minValue, maxValue);
    const hasOnValueChange = !!onValueChange;
    const areaId = React.useId();
    const chartUniqueId = React.useId();
    const glowFilterId = `${chartUniqueId}-area-glow`;

    function onDotClick(itemData: any, event: React.MouseEvent) {
      event.stopPropagation();

      if (!hasOnValueChange) return;
      if (
        (itemData.index === activeDot?.index &&
          itemData.dataKey === activeDot?.dataKey) ||
        (hasOnlyOneValueForKey(data, itemData.dataKey) &&
          activeLegend &&
          activeLegend === itemData.dataKey)
      ) {
        setActiveLegend(undefined);
        setActiveDot(undefined);
        onValueChange?.(null);
      } else {
        setActiveLegend(itemData.dataKey);
        setActiveDot({
          index: itemData.index,
          dataKey: itemData.dataKey,
        });
        onValueChange?.({
          eventType: "dot",
          categoryClicked: itemData.dataKey,
          ...itemData.payload,
        });
      }
    }

    function onCategoryClick(dataKey: string) {
      if (!hasOnValueChange) return;
      if (
        (dataKey === activeLegend && !activeDot) ||
        (hasOnlyOneValueForKey(data, dataKey) &&
          activeDot &&
          activeDot.dataKey === dataKey)
      ) {
        setActiveLegend(undefined);
        onValueChange?.(null);
      } else {
        setActiveLegend(dataKey);
        onValueChange?.({
          eventType: "category",
          categoryClicked: dataKey,
        });
      }
      setActiveDot(undefined);
    }

    const getFillContent = (category: string, colorValue: string | undefined) => {
      const stopOpacity =
        activeDot || (activeLegend && activeLegend !== category) ? 0.1 : 0.3;
      const fillColor = colorValue || "var(--primary)";

      switch (fill) {
        case "none":
          return <stop stopColor={fillColor} stopOpacity={0} />;
        case "gradient":
          return (
            <>
              <stop
                offset="5%"
                stopColor={fillColor}
                stopOpacity={stopOpacity}
              />
              <stop offset="95%" stopColor={fillColor} stopOpacity={0} />
            </>
          );
        case "solid":
        default:
          return <stop stopColor={fillColor} stopOpacity={stopOpacity} />;
      }
    };

    return (
      <div ref={ref} className={cn("h-80 w-full min-h-[320px]", className)} {...other}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsAreaChart
            data={data}
            onClick={
              hasOnValueChange && (activeLegend || activeDot)
                ? () => {
                    setActiveDot(undefined);
                    setActiveLegend(undefined);
                    onValueChange?.(null);
                  }
                : undefined
            }
            margin={{
              bottom: xAxisLabel ? 30 : undefined,
              left: yAxisLabel ? 20 : undefined,
              right: yAxisLabel ? 5 : undefined,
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
                <feGaussianBlur in="SourceGraphic" stdDeviation="2.1" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {categories.map((category) => {
                const color = categoryColors.get(category);
                const colorValue = color ? getColorValue(color) : undefined;
                return (
                  <linearGradient
                    key={`${areaId}-${category}`}
                    id={`areaGradient-${areaId}-${category}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    {getFillContent(category, colorValue)}
                  </linearGradient>
                );
              })}
            </defs>
            {showGridLines ? (
              <CartesianGrid
                className={cn("stroke-border stroke-1 opacity-30")}
                horizontal={true}
                vertical={false}
              />
            ) : null}
            <XAxis
              padding={{ left: paddingValue, right: paddingValue }}
              hide={!showXAxis}
              dataKey={index}
              interval={startEndOnly ? "preserveStartEnd" : intervalType}
              tick={{ transform: "translate(0, 6)" }}
              ticks={
                startEndOnly
                  ? [data[0]?.[index], data[data.length - 1]?.[index]]
                  : undefined
              }
              fill=""
              stroke=""
              className={cn("text-xs fill-muted-foreground")}
              tickLine={false}
              axisLine={false}
              minTickGap={tickGap}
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
              axisLine={false}
              tickLine={false}
              type="number"
              domain={yAxisDomain as AxisDomain}
              tick={{ transform: "translate(-3, 0)" }}
              fill=""
              stroke=""
              className={cn("text-xs fill-muted-foreground")}
              tickFormatter={valueFormatter}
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
              cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
              offset={20}
              position={{ y: 0 }}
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
                                return (
                                  <div
                                    key={index}
                                    className="flex items-center justify-between gap-4"
                                  >
                                    <div className="flex items-center gap-2">
                                      <div
                                        className="h-2 w-2 rounded-full"
                                        style={{
                                          backgroundColor: color
                                            ? getColorValue(color)
                                            : entry.fill,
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
              <div className="flex items-center justify-center gap-4 pt-3 pb-2">
                {categories.map((category) => {
                  const color = categoryColors.get(category);
                  const isActive =
                    !activeLegend || activeLegend === category || !hasOnValueChange;
                  return (
                    <div
                      key={category}
                      className={cn(
                        "flex items-center gap-1.5 cursor-pointer transition-opacity",
                        !isActive && "opacity-30"
                      )}
                      onClick={() =>
                        hasOnValueChange && onCategoryClick(category)
                      }
                      onMouseEnter={() => setHoveredCategory(category)}
                      onMouseLeave={() => setHoveredCategory(undefined)}
                    >
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: color
                            ? getColorValue(color)
                            : undefined,
                        }}
                      />
                      <span className="text-xs text-muted-foreground">
                        {category}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
            {categories.map((category) => {
              const color = categoryColors.get(category);
              const colorValue = color ? getColorValue(color) : "var(--primary)";
              const computedColor = getComputedColor(colorValue);
              const isActive =
                !activeLegend || activeLegend === category || !hasOnValueChange;

              return (
                <Area
                  key={category}
                  type="linear"
                  dataKey={category}
                  stroke={computedColor}
                  fill={
                    fill === "gradient"
                      ? `url(#areaGradient-${areaId}-${category})`
                      : computedColor
                  }
                  fillOpacity={fill === "solid" ? (isActive ? 0.3 : 0.1) : 1}
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  isAnimationActive={false}
                  connectNulls={connectNulls}
                  strokeOpacity={isActive ? 1 : 0.3}
                  stackId={stack ? "stack" : undefined}
                  filter={hoveredCategory === category ? `url(#${glowFilterId})` : undefined}
                  onMouseEnter={() => setHoveredCategory(category)}
                  onMouseLeave={() => setHoveredCategory(undefined)}
                  dot={(props: any) => {
                    const {
                      stroke,
                      strokeWidth,
                      cx: cxCoord,
                      cy: cyCoord,
                      dataKey,
                      index,
                    } = props;

                    if (
                      (hasOnlyOneValueForKey(data, category) &&
                        !(
                          activeDot ||
                          (activeLegend && activeLegend !== category)
                        )) ||
                      (activeDot?.index === index &&
                        activeDot?.dataKey === category)
                    ) {
                      return (
                        <Dot
                          key={index}
                          cx={cxCoord}
                          cy={cyCoord}
                          r={5}
                          stroke={stroke}
                          fill={computedColor || stroke}
                          strokeWidth={strokeWidth}
                          className={hasOnValueChange ? "cursor-pointer" : ""}
                          filter={hoveredCategory === category ? `url(#${glowFilterId})` : undefined}
                          onClick={(_, event) => onDotClick(props, event)}
                        />
                      );
                    }
                    return null;
                  }}
                  activeDot={(props: any) => {
                    const {
                      stroke,
                      strokeWidth,
                      cx: cxCoord,
                      cy: cyCoord,
                    } = props;
                    return (
                      <Dot
                        cx={cxCoord}
                        cy={cyCoord}
                        r={5}
                        stroke={stroke}
                        fill={colorValue || stroke}
                        strokeWidth={strokeWidth}
                        className={hasOnValueChange ? "cursor-pointer" : ""}
                        filter={hoveredCategory === activeDot?.dataKey ? `url(#${glowFilterId})` : undefined}
                        onClick={(_, event) => onDotClick(props, event)}
                      />
                    );
                  }}
                />
              );
            })}
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>
    );
  }
);

AreaChart.displayName = "AreaChart";

export { AreaChart };
