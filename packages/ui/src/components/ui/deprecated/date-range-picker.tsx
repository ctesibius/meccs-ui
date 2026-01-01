import * as React from "react";
import { format, Locale } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar, START_DATE, END_DATE, FocusType } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useDetectTouch } from "@/hooks/use-detect-touch";
import { useDateInput } from "@/hooks/use-date-input";
import { isRangeLengthValid } from "@/lib/dateUtils";
import { toast } from "sonner";
import { differenceInDays, startOfDay } from "date-fns";

export interface DateRangePickerProps {
  label?: string;
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
  error?: boolean;
  minDate?: Date;
  maxDate?: Date;
  dateFormat?: string;
  numberOfMonths?: number;
  // Range length validation
  minimumLength?: number;
  maximumLength?: number;
  // Locale support
  locale?: Locale;
  // Composability - render props pattern
  children?: (props: {
    startDateInputProps: React.InputHTMLAttributes<HTMLInputElement> & { ref: React.Ref<HTMLInputElement> };
    endDateInputProps: React.InputHTMLAttributes<HTMLInputElement> & { ref: React.Ref<HTMLInputElement> };
    focus: FocusType;
  }) => React.ReactNode;
  // Separate inputs mode (default: true for new API, false for backward compat)
  separateInputs?: boolean;
}

const DateRangePicker = React.forwardRef<HTMLInputElement, DateRangePickerProps>(
  (
    {
      label,
      value,
      defaultValue,
      onChange,
      placeholder,
      required,
      disabled,
      size = "default",
      className,
      error,
      minDate,
      maxDate,
      dateFormat = "MMM d, yyyy",
      numberOfMonths = 2,
      minimumLength = 0,
      maximumLength,
      locale,
      children,
      separateInputs = false,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(
      value || defaultValue
    );
    const [focus, setFocus] = React.useState<FocusType>(null);
    const [month, setMonth] = React.useState<Date>(selectedRange?.from || selectedRange?.to || new Date());
    const [validationError, setValidationError] = React.useState<string | null>(null);
    const isTouch = useDetectTouch();

    const startDateInputRef = React.useRef<HTMLInputElement>(null);
    const endDateInputRef = React.useRef<HTMLInputElement>(null);
    const popoverRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedRange(value);
      }
    }, [value]);

    React.useEffect(() => {
      if (selectedRange?.from || selectedRange?.to) {
        setMonth(selectedRange.from || selectedRange.to || new Date());
      }
    }, [selectedRange]);

    const handleSelect = (range: DateRange | undefined) => {
      // Validate range if both dates are selected
      if (range?.from && range?.to) {
        if (!isRangeLengthValid(
          { startDate: range.from, endDate: range.to },
          { minimumLength, maximumLength: maximumLength || undefined }
        )) {
          const rangeLength = differenceInDays(startOfDay(range.to), startOfDay(range.from));
          const message = rangeLength < minimumLength
            ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
            : maximumLength
              ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
              : 'Invalid date range';

          setValidationError(message);
          toast.error("Invalid Date Range", {
            description: message,
          });

          // Clear the invalid end date, keep only the start date
          setSelectedRange({ from: range.from, to: undefined });
          onChange?.({ from: range.from, to: undefined });
          setFocus(END_DATE);
          return;
        }
      }

      // Clear validation error if range is valid or incomplete
      if (!range?.from || !range?.to || isRangeLengthValid(
        { startDate: range.from, endDate: range.to },
        { minimumLength, maximumLength: maximumLength || undefined }
      )) {
        setValidationError(null);
      }

      setSelectedRange(range);
      onChange?.(range);
      // Don't auto-close to allow users to make changes
    };

    const handleStartDateChange = (date: Date | null) => {
      const newRange: DateRange = {
        from: date || undefined,
        to: selectedRange?.to,
      };
      handleSelect(newRange);
      if (date) {
        setMonth(date);
        setFocus(END_DATE);
      }
    };

    const handleEndDateChange = (date: Date | null) => {
      const newRange: DateRange = {
        from: selectedRange?.from,
        to: date || undefined,
      };
      handleSelect(newRange);
      if (date) {
        setMonth(date);
        if (selectedRange?.from) {
          setFocus(null);
        } else {
          setFocus(START_DATE);
        }
      }
    };

    // Use date input hooks for standalone inputs
    const startDateInputProps = useDateInput({
      date: selectedRange?.from || null,
      format: dateFormat,
      locale,
      minimumDate: minDate,
      maximumDate: maxDate,
      onDateChange: handleStartDateChange,
      validate: (date) => {
        if (!selectedRange?.to) return true;
        // Validation handled by Calendar component
        return true;
      },
    });

    const endDateInputProps = useDateInput({
      date: selectedRange?.to || null,
      format: dateFormat,
      locale,
      minimumDate: minDate,
      maximumDate: maxDate,
      onDateChange: handleEndDateChange,
      validate: (date) => {
        if (!selectedRange?.from) return true;
        // Validation handled by Calendar component
        return true;
      },
    });

    // Handle outside click to close popover
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          popoverRef.current &&
          !popoverRef.current.contains(event.target as Node) &&
          !startDateInputRef.current?.contains(event.target as Node) &&
          !endDateInputRef.current?.contains(event.target as Node)
        ) {
          setFocus(null);
        }
      };

      if (focus !== null) {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }
    }, [focus]);

    const displayValue = React.useMemo(() => {
      if (!selectedRange?.from) return "";
      if (selectedRange.from && !selectedRange.to) {
        return format(selectedRange.from, dateFormat, { locale });
      }
      if (selectedRange.from && selectedRange.to) {
        return `${format(selectedRange.from, dateFormat, { locale })} - ${format(selectedRange.to, dateFormat, { locale })}`;
      }
      return "";
    }, [selectedRange, dateFormat, locale]);

    const inputPlaceholder = placeholder || label || "Select date range";

    // Determine if we're selecting start (only from) or end (only to)
    const isSelectingStart = selectedRange?.from && !selectedRange?.to;
    const isSelectingEnd = selectedRange?.to && !selectedRange?.from;

    // Render props pattern support
    if (children) {
      return (
        <div className={cn("nice-dates", className)}>
          {children({
            startDateInputProps: {
              ...startDateInputProps,
              onFocus: () => {
                startDateInputProps.onFocus();
                setFocus(START_DATE);
                if (isTouch) {
                  startDateInputRef.current?.blur();
                }
              },
              ref: startDateInputRef,
              readOnly: isTouch,
            },
            endDateInputProps: {
              ...endDateInputProps,
              onFocus: () => {
                endDateInputProps.onFocus();
                setFocus(END_DATE);
                if (isTouch) {
                  endDateInputRef.current?.blur();
                }
              },
              ref: endDateInputRef,
              readOnly: isTouch,
            },
            focus,
          })}
          <Popover open={!!focus} onOpenChange={(open) => !open && setFocus(null)}>
            <PopoverContent ref={popoverRef} className="w-auto p-0 border-border shadow-lg" align="start" side="bottom" sideOffset={4}>
              <Calendar
                mode="range"
                selected={selectedRange}
                onSelect={handleSelect}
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
        </div>
      );
    }

    // Separate inputs mode
    if (separateInputs) {
      return (
        <Popover open={!!focus} onOpenChange={(open) => !open && setFocus(null)}>
          <div className={cn("flex items-center gap-2 w-full", className)}>
            <div className="relative flex-1">
              {validationError && (
                <p className="text-xs text-destructive mb-1">{validationError}</p>
              )}
              <Input
                ref={startDateInputRef}
                label={label ? `${label} (Start)` : "Start Date"}
                required={required}
                disabled={disabled}
                size={size}
                value={startDateInputProps.value}
                placeholder={startDateInputProps.placeholder}
                readOnly={isTouch}
                aria-invalid={error}
                className={cn(
                  "pr-10 cursor-pointer",
                  (error || validationError) && "border-destructive aria-invalid",
                  focus === START_DATE && "ring-2 ring-ring",
                  size === "sm" && "pr-9",
                  size === "lg" && "pr-11"
                )}
                onFocus={() => {
                  startDateInputProps.onFocus();
                  setFocus(START_DATE);
                  if (isTouch) {
                    startDateInputRef.current?.blur();
                  }
                }}
                onChange={startDateInputProps.onChange}
                onBlur={startDateInputProps.onBlur}
                onClick={() => !disabled && setFocus(START_DATE)}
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
                    disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                    size === "sm" && "h-7 w-7 right-0.5",
                    size === "lg" && "h-9 w-9 right-1.5"
                  )}
                  disabled={disabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!disabled) {
                      setFocus(focus === START_DATE ? null : START_DATE);
                    }
                  }}
                  aria-label="Open calendar"
                >
                  <CalendarIcon className={cn(
                    "h-4 w-4 text-muted-foreground",
                    focus === START_DATE && "text-primary",
                    size === "sm" && "h-3.5 w-3.5",
                    size === "lg" && "h-5 w-5"
                  )} />
                </Button>
              </PopoverTrigger>
            </div>
            <span className="text-muted-foreground mt-6">-</span>
            <div className="relative flex-1">
              {validationError && (
                <p className="text-xs text-destructive mb-1">{validationError}</p>
              )}
              <Input
                ref={endDateInputRef}
                label={label ? `${label} (End)` : "End Date"}
                required={required}
                disabled={disabled}
                size={size}
                value={endDateInputProps.value}
                placeholder={endDateInputProps.placeholder}
                readOnly={isTouch}
                aria-invalid={error}
                className={cn(
                  "pr-10 cursor-pointer",
                  (error || validationError) && "border-destructive aria-invalid",
                  focus === END_DATE && "ring-2 ring-ring",
                  size === "sm" && "pr-9",
                  size === "lg" && "pr-11"
                )}
                onFocus={() => {
                  endDateInputProps.onFocus();
                  setFocus(END_DATE);
                  if (isTouch) {
                    endDateInputRef.current?.blur();
                  }
                }}
                onChange={endDateInputProps.onChange}
                onBlur={endDateInputProps.onBlur}
                onClick={() => !disabled && setFocus(END_DATE)}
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
                    disabled && "opacity-50 cursor-not-allowed pointer-events-none",
                    size === "sm" && "h-7 w-7 right-0.5",
                    size === "lg" && "h-9 w-9 right-1.5"
                  )}
                  disabled={disabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!disabled) {
                      setFocus(focus === END_DATE ? null : END_DATE);
                    }
                  }}
                  aria-label="Open calendar"
                >
                  <CalendarIcon className={cn(
                    "h-4 w-4 text-muted-foreground",
                    focus === END_DATE && "text-primary",
                    size === "sm" && "h-3.5 w-3.5",
                    size === "lg" && "h-5 w-5"
                  )} />
                </Button>
              </PopoverTrigger>
            </div>
          </div>
          <PopoverContent ref={popoverRef} className="w-auto p-0 border-border shadow-lg" align="start" side="bottom" sideOffset={4}>
            <Calendar
              mode="range"
              selected={selectedRange}
              onSelect={handleSelect}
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
      );
    }

    // Single input mode (backward compatible)
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <div className={cn("relative w-full", className)}>
          <Input
            ref={ref}
            label={label}
            required={required}
            disabled={disabled}
            size={size}
            value={displayValue}
            placeholder={inputPlaceholder}
            readOnly
            aria-invalid={error}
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
          <Calendar
            mode="range"
            selected={selectedRange}
            onSelect={handleSelect}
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
    );
  }
);

DateRangePicker.displayName = "DateRangePicker";

export { DateRangePicker };

