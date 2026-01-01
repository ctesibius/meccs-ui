import * as React from "react";
import { format, Locale, set } from "date-fns";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar, START_DATE, END_DATE, FocusType } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useDetectTouch } from "@/hooks/use-detect-touch";
import { useDateInput } from "@/hooks/use-date-input";
import { isRangeLengthValid, setTime } from "@/lib/dateUtils";
import { toast } from "sonner";
import { differenceInDays, startOfDay } from "date-fns";

export interface DatePickerProps {
  label: string;
  // Single date mode props
  value?: Date | DateRange;
  defaultValue?: Date | DateRange;
  onChange?: (date: Date | DateRange | undefined) => void;
  // Range mode
  enableRange?: boolean;
  // Time mode
  enableTime?: boolean;
  // Separate inputs for range mode (useful for 2-column project boards)
  separateInputs?: boolean;
  // Range validation
  minimumLength?: number;
  maximumLength?: number;
  // Common props
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
  error?: boolean;
  minDate?: Date;
  maxDate?: Date;
  dateFormat?: string;
  timeFormat?: string;
  numberOfMonths?: number;
  locale?: Locale;
}

const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      label,
      value,
      defaultValue,
      onChange,
      enableRange = false,
      enableTime = false,
      separateInputs = false,
      minimumLength = 0,
      maximumLength,
      placeholder,
      required,
      disabled,
      size = "default",
      className,
      error,
      minDate,
      maxDate,
      dateFormat = "MMM d, yyyy",
      timeFormat = "HH:mm",
      numberOfMonths = 2,
      locale,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const isTouch = useDetectTouch();

    // Time state for single date mode
    const [timeValue, setTimeValue] = React.useState<string>(() => {
      if (enableTime && !enableRange) {
        const date = value as Date | undefined || defaultValue as Date | undefined;
        if (date) {
          return format(date, timeFormat, { locale });
        }
      }
      return "00:00";
    });

    // Time state for range mode
    const [startTimeValue, setStartTimeValue] = React.useState<string>(() => {
      if (enableTime && enableRange) {
        const range = value as DateRange | undefined || defaultValue as DateRange | undefined;
        if (range?.from) {
          return format(range.from, timeFormat, { locale });
        }
      }
      return "00:00";
    });
    const [endTimeValue, setEndTimeValue] = React.useState<string>(() => {
      if (enableTime && enableRange) {
        const range = value as DateRange | undefined || defaultValue as DateRange | undefined;
        if (range?.to) {
          return format(range.to, timeFormat, { locale });
        }
      }
      return "00:00";
    });

    // Determine if value is Date or DateRange
    const isRangeValue = enableRange && (value && typeof value === "object" && ("from" in value || "to" in value));
    const isRangeDefault = enableRange && (defaultValue && typeof defaultValue === "object" && ("from" in defaultValue || "to" in defaultValue));

    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
      !enableRange ? (value as Date | undefined) || (defaultValue as Date | undefined) : undefined
    );
    const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(
      enableRange ? (value as DateRange | undefined) || (defaultValue as DateRange | undefined) : undefined
    );
    const [focus, setFocus] = React.useState<FocusType>(null);
    const [month, setMonth] = React.useState<Date>(
      enableRange
        ? (selectedRange?.from || selectedRange?.to || new Date())
        : (selectedDate || new Date())
    );
    const [validationError, setValidationError] = React.useState<string | null>(null);

    const startDateInputRef = React.useRef<HTMLInputElement>(null);
    const endDateInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
      if (value !== undefined) {
        if (enableRange && isRangeValue) {
          setSelectedRange(value as DateRange);
        } else if (!enableRange) {
          setSelectedDate(value as Date);
        }
      }
    }, [value, enableRange, isRangeValue]);

    React.useEffect(() => {
      if (enableRange && (selectedRange?.from || selectedRange?.to)) {
        setMonth(selectedRange.from || selectedRange.to || new Date());
      } else if (!enableRange && selectedDate) {
        setMonth(selectedDate);
      }
    }, [selectedRange, selectedDate, enableRange]);

    // Single date mode handler
    const handleSingleSelect = (date: Date | undefined) => {
      if (date && enableTime) {
        // Preserve time from existing date or use current time value
        let newDate: Date;
        if (selectedDate) {
          newDate = setTime(date, selectedDate);
        } else {
          // Parse time value and apply to date
          const [hours, minutes] = timeValue.split(':').map(Number);
          newDate = set(date, { hours: hours || 0, minutes: minutes || 0, seconds: 0 });
        }
        setSelectedDate(newDate);
        onChange?.(newDate);
      } else {
        setSelectedDate(date);
        onChange?.(date);
      }
    };

    // Time change handler for single date
    const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newTimeValue = event.target.value;
      setTimeValue(newTimeValue);

      // Parse time and update date
      const [hours, minutes] = newTimeValue.split(':').map(Number);
      if (!isNaN(hours) && !isNaN(minutes) && selectedDate) {
        const newDate = set(selectedDate, { hours, minutes, seconds: 0 });
        setSelectedDate(newDate);
        onChange?.(newDate);
      }
    };

    // Update time value when selectedDate changes
    React.useEffect(() => {
      if (enableTime && !enableRange && selectedDate) {
        setTimeValue(format(selectedDate, timeFormat, { locale }));
      }
    }, [selectedDate, enableTime, enableRange, timeFormat, locale]);

    // Range mode handler
    const handleRangeSelect = (range: DateRange | undefined) => {
      // Validate range if both dates are selected
      if (range?.from && range?.to) {
        if (minimumLength > 0 || maximumLength) {
          if (!isRangeLengthValid(
            { startDate: range.from, endDate: range.to },
            { minimumLength, maximumLength: maximumLength || undefined }
          )) {
            const rangeLength = differenceInDays(range.to, range.from);
            const message = rangeLength < minimumLength
              ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
              : maximumLength
                ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
                : 'Invalid date range';

            toast.error("Invalid Date Range", {
              description: message,
            });

            setValidationError(message);
            // Reset to just the first date
            const invalidRange = { from: range.from, to: undefined };
            setSelectedRange(invalidRange);
            onChange?.(invalidRange);
            setFocus(END_DATE);
            return;
          }
        }
        setValidationError(null);
      }

      setSelectedRange(range);
      onChange?.(range);

      if (range?.from && !range?.to) {
        setFocus(END_DATE);
      } else if (range?.from && range?.to) {
        setFocus(null);
      }
    };

    // Single date display
    const displayValue = React.useMemo(() => {
      if (enableRange || !selectedDate) return "";
      if (enableTime) {
        return `${format(selectedDate, dateFormat, { locale })} ${format(selectedDate, timeFormat, { locale })}`;
      }
      return format(selectedDate, dateFormat, { locale });
    }, [enableRange, enableTime, selectedDate, dateFormat, timeFormat, locale]);

    // Range display
    const displayRangeValue = React.useMemo(() => {
      if (!enableRange || !selectedRange) return "";
      if (selectedRange.from && !selectedRange.to) {
        return format(selectedRange.from, dateFormat, { locale });
      }
      if (selectedRange.from && selectedRange.to) {
        return `${format(selectedRange.from, dateFormat, { locale })} - ${format(selectedRange.to, dateFormat, { locale })}`;
      }
      return "";
    }, [enableRange, selectedRange, dateFormat, locale]);

    const inputPlaceholder = placeholder || label;

    // Range mode with separate inputs (for 2-column project boards)
    if (enableRange && separateInputs) {
      const startDateInputProps = useDateInput({
        date: selectedRange?.from,
        format: dateFormat,
        locale,
        minimumDate: minDate,
        maximumDate: maxDate,
        onDateChange: (date) => {
          const newRange: DateRange = { from: date, to: selectedRange?.to };
          handleRangeSelect(newRange);
        },
      });

      const endDateInputProps = useDateInput({
        date: selectedRange?.to,
        format: dateFormat,
        locale,
        minimumDate: selectedRange?.from || minDate,
        maximumDate: maxDate,
        onDateChange: (date) => {
          const newRange: DateRange = { from: selectedRange?.from, to: date };
          handleRangeSelect(newRange);
        },
      });

      return (
        <div className={cn("space-y-2", className)}>
          <Popover open={!!focus} onOpenChange={(open) => !open && setFocus(null)}>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Input
                  {...startDateInputProps}
                  ref={startDateInputRef}
                  label={`${label} (Start)`}
                  required={required}
                  disabled={disabled}
                  size={size}
                  placeholder={`Start ${inputPlaceholder}`}
                  readOnly={isTouch}
                  aria-invalid={error || !!validationError}
                  className={cn(
                    "pr-10 cursor-pointer",
                    error && "aria-invalid",
                    size === "sm" && "pr-9",
                    size === "lg" && "pr-11"
                  )}
                  onFocus={() => {
                    setFocus(START_DATE);
                    if (isTouch) {
                      startDateInputRef.current?.blur();
                    }
                  }}
                />
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md",
                      "hover:bg-accent/50 transition-colors",
                      disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                      size === "sm" && "h-7 w-7 right-0.5",
                      size === "lg" && "h-9 w-9 right-1.5"
                    )}
                    disabled={disabled}
                  >
                    <CalendarIcon className={cn(
                      "h-4 w-4 text-muted-foreground",
                      size === "sm" && "h-3.5 w-3.5",
                      size === "lg" && "h-5 w-5"
                    )} />
                  </Button>
                </PopoverTrigger>
              </div>
              <div className="relative">
                <Input
                  {...endDateInputProps}
                  ref={endDateInputRef}
                  label={`${label} (End)`}
                  required={required}
                  disabled={disabled}
                  size={size}
                  placeholder={`End ${inputPlaceholder}`}
                  readOnly={isTouch}
                  aria-invalid={error || !!validationError}
                  className={cn(
                    "pr-10 cursor-pointer",
                    error && "aria-invalid",
                    size === "sm" && "pr-9",
                    size === "lg" && "pr-11"
                  )}
                  onFocus={() => {
                    setFocus(END_DATE);
                    if (isTouch) {
                      endDateInputRef.current?.blur();
                    }
                  }}
                />
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md",
                      "hover:bg-accent/50 transition-colors",
                      disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                      size === "sm" && "h-7 w-7 right-0.5",
                      size === "lg" && "h-9 w-9 right-1.5"
                    )}
                    disabled={disabled}
                  >
                    <CalendarIcon className={cn(
                      "h-4 w-4 text-muted-foreground",
                      size === "sm" && "h-3.5 w-3.5",
                      size === "lg" && "h-5 w-5"
                    )} />
                  </Button>
                </PopoverTrigger>
              </div>
            </div>
            <PopoverContent
              className="w-auto p-0 border-border shadow-lg"
              align="start"
              side="bottom"
              sideOffset={4}
            >
              <Calendar
                mode="range"
                selected={selectedRange}
                {...({ onSelect: handleRangeSelect } as any)}
                focus={focus}
                onFocusChange={setFocus}
                disabled={(date) => {
                  if (minDate && date < minDate) return true;
                  if (maxDate && date > maxDate) return true;
                  return false;
                }}
                numberOfMonths={numberOfMonths}
                minimumLength={minimumLength}
                maximumLength={maximumLength}
                locale={locale}
                month={month}
                onMonthChange={setMonth}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          {validationError && (
            <p className="text-sm text-destructive">{validationError}</p>
          )}
        </div>
      );
    }

    // Single input mode (single date or combined range input)
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <div className={cn("relative w-full", className)}>
          <Input
            ref={ref}
            label={label}
            required={required}
            disabled={disabled}
            size={size}
            value={enableRange ? displayRangeValue : displayValue}
            placeholder={inputPlaceholder}
            readOnly
            aria-invalid={error || !!validationError}
            className={cn(
              "pr-10 cursor-pointer",
              error && "aria-invalid",
              size === "sm" && "pr-9",
              size === "lg" && "pr-11"
            )}
            onClick={() => !disabled && setOpen(true)}
            {...props}
          />
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md",
                "hover:bg-accent/50 transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                size === "sm" && "h-7 w-7 right-0.5",
                size === "lg" && "h-9 w-9 right-1.5"
              )}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                if (!disabled) {
                  setOpen(!open);
                }
              }}
              aria-label="Open calendar"
              aria-expanded={open}
            >
              <CalendarIcon className={cn(
                "h-4 w-4 text-muted-foreground transition-all duration-200",
                open && "text-primary scale-110",
                size === "sm" && "h-3.5 w-3.5",
                size === "lg" && "h-5 w-5"
              )} />
              <span className="sr-only">Open calendar</span>
            </Button>
          </PopoverTrigger>
        </div>
        <PopoverContent
          className="w-auto p-0 border-border shadow-lg"
          align="start"
          side="bottom"
          sideOffset={4}
        >
          {enableRange ? (
            <Calendar
              mode="range"
              selected={selectedRange}
              {...({ onSelect: handleRangeSelect } as any)}
              disabled={(date) => {
                if (minDate && date < minDate) return true;
                if (maxDate && date > maxDate) return true;
                return false;
              }}
              numberOfMonths={numberOfMonths}
              minimumLength={minimumLength}
              maximumLength={maximumLength}
              locale={locale}
              month={month}
              onMonthChange={setMonth}
              initialFocus
            />
          ) : (
            <div className={enableTime ? "p-4 space-y-4" : ""}>
              <Calendar
                mode="single"
                selected={selectedDate}
                {...({ onSelect: handleSingleSelect } as any)}
                disabled={(date) => {
                  if (minDate && date < minDate) return true;
                  if (maxDate && date > maxDate) return true;
                  return false;
                }}
                locale={locale}
                initialFocus
              />
              {enableTime && (
                <div className="flex items-center gap-2 border-t pt-4">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <Input
                    type="time"
                    value={timeValue}
                    onChange={handleTimeChange}
                    className="w-32"
                    placeholder={timeFormat}
                    label=""
                  />
                </div>
              )}
            </div>
          )}
        </PopoverContent>
      </Popover>
    );
  }
);

DatePicker.displayName = "DatePicker";

export { DatePicker };

