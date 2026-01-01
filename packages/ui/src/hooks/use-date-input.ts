import { useEffect, useState } from 'react';
import { format, parse, isValid, Locale } from 'date-fns';
import { isSelectable } from '@/lib/dateUtils';

export interface UseDateInputOptions {
  date?: Date | null;
  format?: string;
  locale?: Locale;
  minimumDate?: Date;
  maximumDate?: Date;
  onDateChange?: (date: Date | null) => void;
  validate?: (date: Date) => boolean;
}

export interface UseDateInputReturn {
  onFocus: () => void;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  placeholder: string;
  type: 'text';
  value: string;
}

/**
 * Hook for standalone date input handling
 * Handles date parsing, validation, and formatting
 */
export function useDateInput({
  date: selectedDate,
  format: receivedFormatString,
  locale,
  minimumDate,
  maximumDate,
  onDateChange,
  validate,
}: UseDateInputOptions): UseDateInputReturn {
  // Default format string based on locale or fallback
  const formatString =
    receivedFormatString ||
    (locale?.formatLong?.date({ width: 'short' }) as string) ||
    'MM/dd/yyyy';

  const formatDate = (date: Date): string => {
    return format(date, formatString, { locale });
  };

  const parseDate = (dateString: string): Date => {
    return parse(dateString, formatString, selectedDate || new Date());
  };

  const isValidAndSelectable = (date: Date): boolean => {
    return (
      isValid(date) &&
      isSelectable(date, { minimumDate, maximumDate }) &&
      (!validate || validate(date))
    );
  };

  const [value, setValue] = useState<string>(
    selectedDate && isValidAndSelectable(selectedDate) ? formatDate(selectedDate) : ''
  );
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    const parsedDate = parseDate(newValue);
    setValue(newValue);

    if (isValidAndSelectable(parsedDate)) {
      onDateChange?.(parsedDate);
    }
  };

  const handleBlur = () => {
    if (value) {
      const parsedDate = parseDate(value);

      if (isValidAndSelectable(parsedDate)) {
        setValue(formatDate(parsedDate));
      } else if (selectedDate && isValidAndSelectable(selectedDate)) {
        setValue(formatDate(selectedDate));
      } else {
        setValue('');
      }
    } else if (selectedDate) {
      onDateChange?.(null);
    }

    setFocused(false);
  };

  useEffect(() => {
    if (!focused) {
      setValue(
        selectedDate && isValidAndSelectable(selectedDate) ? formatDate(selectedDate) : ''
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, focused]);

  return {
    onFocus: handleFocus,
    onChange: handleChange,
    onBlur: handleBlur,
    placeholder: formatString.toLowerCase(),
    type: 'text',
    value,
  };
}

