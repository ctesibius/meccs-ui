/**
 * Chart utility functions for color management and data processing
 * Compatible with meccs-ui design tokens
 *
 * Utilities inspired by and compatible with recharts DataUtils patterns
 */

import { generateThemeAwareChartColor } from './colorThemeUtils';

// ============================================================================
// Type Guards
// ============================================================================

/**
 * Type guard: Checks if a value is a percent string (ends with '%')
 */
export const isPercent = (value: string | number | undefined): value is string =>
  typeof value === 'string' && value.indexOf('%') === value.length - 1;

/**
 * Type guard: Checks if a value is a valid number
 */
export const isNumber = (value: unknown): value is number => {
  if (typeof value !== 'number' && !(value instanceof Number)) {
    return false;
  }
  // Check for NaN using the fact that NaN !== NaN
  // eslint-disable-next-line eqeqeq
  return value == +value;
};

/**
 * Type guard: Checks if a value is a number or string
 */
export const isNumOrStr = (value: unknown): value is number | string =>
  isNumber(value) || typeof value === 'string';

/**
 * Type guard: Checks if a value is null or undefined
 */
export const isNullish = (value: unknown): value is null | undefined =>
  value === null || typeof value === 'undefined';

/**
 * Type guard: Checks if a value is not null nor undefined
 */
export function isNotNil<T>(value: T): value is NonNullable<T> {
  return value != null;
}

// ============================================================================
// Math Utilities
// ============================================================================

/**
 * Returns the sign of a number (-1, 0, or 1)
 */
export const mathSign = (value: number): number => {
  if (value === 0) return 0;
  return value > 0 ? 1 : -1;
};

/**
 * Calculates the numeric value represented by a percent string or number, based on a total value.
 *
 * @param percent - The percent value to convert. Can be a number (e.g. 25) or a string ending with '%' (e.g. '25%').
 * @param totalValue - The total value to calculate the percent of. Required if `percent` is a percent string.
 * @param defaultValue - The value returned if `percent` is undefined, invalid, or cannot be converted to a number.
 * @param validate - If true, ensures the result does not exceed `totalValue` (when provided).
 * @returns The calculated value, or `defaultValue` for invalid input.
 */
export const getPercentValue = (
  percent: number | string | undefined,
  totalValue: number | undefined,
  defaultValue = 0,
  validate = false,
): number => {
  if (!isNumber(percent) && typeof percent !== 'string') {
    return defaultValue;
  }

  let value: number;

  if (isPercent(percent)) {
    if (totalValue == null) {
      return defaultValue;
    }
    const index = percent.indexOf('%');
    value = (totalValue * parseFloat(percent.slice(0, index))) / 100;
  } else {
    value = +percent;
  }

  // Check for NaN
  // eslint-disable-next-line eqeqeq
  if (typeof value !== 'number' || value != +value) {
    value = defaultValue;
  }

  if (validate && totalValue != null && value > totalValue) {
    value = totalValue;
  }

  return value;
};

/**
 * Interpolates between two values
 */
export function interpolate(start: unknown, end: number, t: number): number;
export function interpolate(start: unknown, end: null, t: number): null;
export function interpolate(start: unknown, end: number | null, t: number): number | null;
export function interpolate(start: unknown, end: number | null, t: number): number | null {
  if (isNumber(start) && isNumber(end)) {
    return start + t * (end - start);
  }
  return end;
}

// ============================================================================
// Array Utilities
// ============================================================================

/**
 * Checks if an array has duplicate values
 */
export const hasDuplicate = (ary: ReadonlyArray<unknown>): boolean => {
  if (!Array.isArray(ary)) {
    return false;
  }

  const len = ary.length;
  const cache: Record<string, boolean> = {};

  for (let i = 0; i < len; i++) {
    if (!cache[String(ary[i])]) {
      cache[String(ary[i])] = true;
    } else {
      return true;
    }
  }

  return false;
};

/**
 * Finds an entry in an array by key/value or function
 * Simplified version without external dependencies
 */
export function findEntryInArray<T>(
  ary: ReadonlyArray<T>,
  specifiedKey: number | string | ((entry: T) => unknown),
  specifiedValue: unknown,
): T | undefined {
  if (!ary || !ary.length) {
    return undefined;
  }

  return ary.find((entry) => {
    if (!entry) return false;

    if (typeof specifiedKey === 'function') {
      return specifiedKey(entry) === specifiedValue;
    }

    // Simple property access - doesn't handle nested paths like 'a.b.c'
    if (typeof specifiedKey === 'string' || typeof specifiedKey === 'number') {
      return (entry as Record<string | number, unknown>)[specifiedKey] === specifiedValue;
    }

    return false;
  });
}

// ============================================================================
// String Utilities
// ============================================================================

/**
 * Uppercase the first letter of a string
 */
export const upperFirst = (value: string): string => {
  if (isNullish(value)) {
    return value;
  }
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
};

// ============================================================================
// General Utilities
// ============================================================================

/**
 * No-operation function that does nothing.
 * Useful as a placeholder or default callback function.
 */
export function noop(): void {}

// ============================================================================
// Color Management
// ============================================================================

export type AvailableChartColorsKeys =
  | "blue"
  | "blue-light"
  | "cyan"
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "pink"
  | "purple"
  | "indigo"
  | "slate"
  | "gray"
  | "primary"
  | "success"
  | "warning"
  | "destructive"
  | "muted";

export type ChartColorToken = AvailableChartColorsKeys | string;

export const AvailableChartColors: AvailableChartColorsKeys[] = [
  "blue",
  "blue-light",
  "cyan",
  "green",
  "yellow",
  "orange",
  "red",
  "pink",
  "purple",
  "indigo",
  "slate",
  "gray",
  "primary",
  "success",
  "warning",
  "destructive",
  "muted",
];

/**
 * Maps chart color keys to CSS variable names from design tokens
 */
export const getColorClassName = (
  color: AvailableChartColorsKeys,
  type: "bg" | "stroke" | "fill" | "text" = "bg"
): string => {
  const colorMap: Record<AvailableChartColorsKeys, Record<string, string>> = {
    blue: {
      bg: "bg-blue-500",
      stroke: "stroke-blue-500",
      fill: "fill-blue-500",
      text: "text-blue-500",
    },
    "blue-light": {
      bg: "bg-blue-400",
      stroke: "stroke-blue-400",
      fill: "fill-blue-400",
      text: "text-blue-400",
    },
    cyan: {
      bg: "bg-cyan-500",
      stroke: "stroke-cyan-500",
      fill: "fill-cyan-500",
      text: "text-cyan-500",
    },
    green: {
      bg: "bg-green-500",
      stroke: "stroke-green-500",
      fill: "fill-green-500",
      text: "text-green-500",
    },
    yellow: {
      bg: "bg-yellow-500",
      stroke: "stroke-yellow-500",
      fill: "fill-yellow-500",
      text: "text-yellow-500",
    },
    orange: {
      bg: "bg-orange-500",
      stroke: "stroke-orange-500",
      fill: "fill-orange-500",
      text: "text-orange-500",
    },
    red: {
      bg: "bg-red-500",
      stroke: "stroke-red-500",
      fill: "fill-red-500",
      text: "text-red-500",
    },
    pink: {
      bg: "bg-pink-500",
      stroke: "stroke-pink-500",
      fill: "fill-pink-500",
      text: "text-pink-500",
    },
    purple: {
      bg: "bg-purple-500",
      stroke: "stroke-purple-500",
      fill: "fill-purple-500",
      text: "text-purple-500",
    },
    indigo: {
      bg: "bg-indigo-500",
      stroke: "stroke-indigo-500",
      fill: "fill-indigo-500",
      text: "text-indigo-500",
    },
    slate: {
      bg: "bg-slate-500",
      stroke: "stroke-slate-500",
      fill: "fill-slate-500",
      text: "text-slate-500",
    },
    gray: {
      bg: "bg-gray-500",
      stroke: "stroke-gray-500",
      fill: "fill-gray-500",
      text: "text-gray-500",
    },
    primary: {
      bg: "bg-primary",
      stroke: "stroke-primary",
      fill: "fill-primary",
      text: "text-primary",
    },
    success: {
      bg: "bg-success",
      stroke: "stroke-success",
      fill: "fill-success",
      text: "text-success",
    },
    warning: {
      bg: "bg-warning",
      stroke: "stroke-warning",
      fill: "fill-warning",
      text: "text-warning",
    },
    destructive: {
      bg: "bg-destructive",
      stroke: "stroke-destructive",
      fill: "fill-destructive",
      text: "text-destructive",
    },
    muted: {
      bg: "bg-muted",
      stroke: "stroke-muted",
      fill: "fill-muted",
      text: "text-muted-foreground",
    },
  };

  return colorMap[color]?.[type] || colorMap.primary[type];
};

/**
 * Gets CSS variable value for design token colors
 */
export const getColorValue = (
  color: AvailableChartColorsKeys | string
): string => {
  if (color.startsWith("#") || color.startsWith("rgb") || color.startsWith("hsl")) {
    return color;
  }

  const tokenMap: Record<string, string> = {
    primary: "var(--primary, hsl(221, 83%, 53%))",
    success: "var(--success, hsl(142, 76%, 36%))",
    warning: "var(--warning, hsl(38, 92%, 50%))",
    destructive: "var(--destructive, hsl(0, 84%, 60%))",
    muted: "var(--muted, hsl(215, 16%, 47%))",
    blue: "hsl(217, 91%, 60%)",
    "blue-light": "hsl(217, 100%, 68%)",
    cyan: "hsl(192, 90%, 52%)",
    green: "hsl(142, 70%, 45%)",
    yellow: "hsl(48, 100%, 58%)",
    orange: "hsl(24, 95%, 55%)",
    red: "hsl(0, 84%, 60%)",
    pink: "hsl(330, 81%, 60%)",
    purple: "hsl(262, 83%, 58%)",
    indigo: "hsl(231, 74%, 60%)",
    slate: "hsl(215, 16%, 47%)",
    gray: "hsl(215, 10%, 60%)",
  };

  return tokenMap[color] || tokenMap.primary;
};

/**
 * Generates a theme-aware dynamic color for charts
 * Uses centralized color conversion utility for proper light/dark theme adaptation
 */
const generateDynamicColor = (category: string, index: number): string => {
  return generateThemeAwareChartColor(category, index);
};

export const getDefaultChartColors = (
  categories: string[]
): ChartColorToken[] => {
  const palette: ChartColorToken[] = [];
  categories.forEach((category, index) => {
    if (index < AvailableChartColors.length) {
      palette.push(AvailableChartColors[index]);
    } else {
      palette.push(generateDynamicColor(category, index));
    }
  });
  return palette;
};

/**
 * Constructs a map of category names to color keys
 */
export const constructCategoryColors = (
  categories: string[],
  colors?: ChartColorToken[]
): Map<string, ChartColorToken> => {
  const palette: ChartColorToken[] = (() => {
    if (colors && colors.length > 0) {
      const filledColors = [...colors];
      if (filledColors.length < categories.length) {
        for (let i = filledColors.length; i < categories.length; i++) {
          filledColors.push(generateDynamicColor(categories[i], i));
        }
      }
      return filledColors;
    }
    return getDefaultChartColors(categories);
  })();

  const categoryColors = new Map<string, ChartColorToken>();

  categories.forEach((category, index) => {
    const paletteColor =
      palette[index] ??
      (index < AvailableChartColors.length
        ? AvailableChartColors[index]
        : generateDynamicColor(category, index));
    categoryColors.set(category, paletteColor);
  });
  return categoryColors;
};

/**
 * Gets Y-axis domain based on auto-min value and min/max constraints
 */
export const getYAxisDomain = (
  autoMinValue: boolean,
  minValue: number | undefined,
  maxValue: number | undefined
): [number, number] | ["auto", number] | [number, "auto"] | ["auto", "auto"] => {
  if (autoMinValue && (minValue !== undefined || maxValue !== undefined)) {
    return [
      minValue ?? "auto",
      maxValue ?? "auto",
    ] as [number | "auto", number | "auto"];
  }
  if (minValue !== undefined || maxValue !== undefined) {
    return [minValue ?? 0, maxValue ?? "auto"] as [number, number | "auto"];
  }
  return ["auto", "auto"];
};

/**
 * Checks if data has only one value for a given key
 */
export const hasOnlyOneValueForKey = (
  data: Record<string, any>[],
  key: string
): boolean => {
  const values = data.map((item) => item[key]).filter((val) => val !== null && val !== undefined);
  const uniqueValues = new Set(values);
  return uniqueValues.size === 1;
};
