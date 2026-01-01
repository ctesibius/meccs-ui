import { differenceInDays, isAfter, isBefore, startOfDay, set } from 'date-fns';

/**
 * Check if a date is selectable based on minimum and maximum date constraints
 */
export const isSelectable = (
  date: Date,
  constraints: { minimumDate?: Date; maximumDate?: Date }
): boolean => {
  const { minimumDate, maximumDate } = constraints;

  if (minimumDate && isBefore(date, startOfDay(minimumDate))) {
    return false;
  }

  if (maximumDate && isAfter(date, maximumDate)) {
    return false;
  }

  return true;
};

/**
 * Merge base modifiers with custom modifiers
 * If a modifier exists in both, they are combined with OR logic
 */
export const mergeModifiers = (
  baseModifiers: Record<string, (date: Date) => boolean>,
  newModifiers?: Record<string, (date: Date) => boolean>
): Record<string, (date: Date) => boolean> => {
  const modifiers = { ...baseModifiers };

  if (!newModifiers) {
    return baseModifiers;
  }

  Object.keys(newModifiers).forEach((name) => {
    modifiers[name] = baseModifiers[name]
      ? (date: Date) => baseModifiers[name](date) || newModifiers[name](date)
      : newModifiers[name];
  });

  return modifiers;
};

/**
 * Set the time of a date to match another date's time
 * Preserves hours, minutes, and seconds from dateWithTime
 */
export const setTime = (date: Date, dateWithTime: Date): Date => {
  return set(date, {
    hours: dateWithTime.getHours(),
    minutes: dateWithTime.getMinutes(),
    seconds: dateWithTime.getSeconds(),
  });
};

/**
 * Check if a date range length is valid based on minimum and maximum length constraints
 */
export const isRangeLengthValid = (
  range: { startDate: Date; endDate: Date },
  constraints: { minimumLength: number; maximumLength?: number | null }
): boolean => {
  const { startDate, endDate } = range;
  const { minimumLength, maximumLength } = constraints;

  if (!startDate || !endDate) {
    return false;
  }

  // differenceInDays returns the difference, but we need the count of days in the range
  // e.g., Jan 1 to Jan 4: differenceInDays = 3, but actual days = 4 (1, 2, 3, 4)
  // So we add 1 to get the inclusive count
  const rangeLength = differenceInDays(startOfDay(endDate), startOfDay(startDate)) + 1;

  if (rangeLength < minimumLength) {
    return false;
  }

  if (maximumLength && rangeLength > maximumLength) {
    return false;
  }

  return true;
};

