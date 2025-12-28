/**
 * Data Table Formatters
 * Formatting utilities for DataTableAdvanced
 */

export type FormatterType = 'currency' | 'percentage' | 'date' | 'number' | 'text';

export interface FormatOptions {
  currency?: string;
  currencySymbol?: string;
  decimals?: number;
  dateFormat?: 'iso' | 'short' | 'long' | 'relative';
  locale?: string;
}

/**
 * Format currency value
 */
export function formatCurrency(
  value: unknown,
  options: FormatOptions = {}
): string {
  const numValue = typeof value === 'number' ? value : parseFloat(String(value ?? 0));
  const {
    currency = 'USD',
    currencySymbol = '$',
    decimals = 2,
    locale = 'en-US',
  } = options;

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(numValue);
  } catch {
    return `${currencySymbol}${numValue.toFixed(decimals)}`;
  }
}

/**
 * Format percentage value
 */
export function formatPercentage(
  value: unknown,
  options: FormatOptions = {}
): string {
  const numValue = typeof value === 'number' ? value : parseFloat(String(value ?? 0));
  const { decimals = 2 } = options;
  return `${numValue.toFixed(decimals)}%`;
}

/**
 * Format date value
 */
export function formatDate(
  value: unknown,
  options: FormatOptions = {}
): string {
  const { dateFormat = 'short', locale = 'en-US' } = options;

  let date: Date;
  if (value instanceof Date) {
    date = value;
  } else if (typeof value === 'string' || typeof value === 'number') {
    date = new Date(value);
  } else {
    return String(value ?? '');
  }

  if (isNaN(date.getTime())) {
    return String(value ?? '');
  }

  try {
    switch (dateFormat) {
      case 'iso':
        return date.toISOString();
      case 'short':
        return new Intl.DateTimeFormat(locale, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }).format(date);
      case 'long':
        return new Intl.DateTimeFormat(locale, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(date);
      case 'relative':
        return formatRelativeTime(date);
      default:
        return date.toLocaleDateString(locale);
    }
  } catch {
    return date.toLocaleDateString();
  }
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;

  return date.toLocaleDateString();
}

/**
 * Format number value
 */
export function formatNumber(
  value: unknown,
  options: FormatOptions = {}
): string {
  const numValue = typeof value === 'number' ? value : parseFloat(String(value ?? 0));
  const { decimals = 2, locale = 'en-US' } = options;

  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(numValue);
  } catch {
    return numValue.toFixed(decimals);
  }
}

/**
 * Format text value (uppercase, lowercase, capitalize)
 */
export function formatText(
  value: unknown,
  options: FormatOptions & { transform?: 'uppercase' | 'lowercase' | 'capitalize' } = {}
): string {
  const stringValue = String(value ?? '');
  const { transform } = options;

  switch (transform) {
    case 'uppercase':
      return stringValue.toUpperCase();
    case 'lowercase':
      return stringValue.toLowerCase();
    case 'capitalize':
      return stringValue.charAt(0).toUpperCase() + stringValue.slice(1).toLowerCase();
    default:
      return stringValue;
  }
}

/**
 * Format value based on formatter type
 */
export function formatValue(
  value: unknown,
  formatter: FormatterType | ((value: unknown) => string),
  options: FormatOptions = {}
): string {
  if (typeof formatter === 'function') {
    return formatter(value);
  }

  switch (formatter) {
    case 'currency':
      return formatCurrency(value, options);
    case 'percentage':
      return formatPercentage(value, options);
    case 'date':
      return formatDate(value, options);
    case 'number':
      return formatNumber(value, options);
    case 'text':
      return formatText(value, options);
    default:
      return String(value ?? '');
  }
}

