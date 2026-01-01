import * as React from "react";
import { format, Locale, set } from "date-fns";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { setTime } from "@/lib/dateUtils";

export interface DateTimeRangePickerProps {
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
  timeFormat?: string;
  numberOfMonths?: number;
  minimumLength?: number;
  maximumLength?: number;
  locale?: Locale;
  separateInputs?: boolean;
}

const DateTimeRangePicker = React.forwardRef<HTMLInputElement, DateTimeRangePickerProps>(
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
      timeFormat = "HH:mm",
      numberOfMonths = 2,
      minimumLength = 0,
      maximumLength,
      locale,
      separateInputs = false,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(
      value || defaultValue
    );
    const [startTimeValue, setStartTimeValue] = React.useState<string>(() => {
      const date = value?.from || defaultValue?.from;
      if (date) {
        return format(date, timeFormat, { locale });
      }
      return "00:00";
    });
    const [endTimeValue, setEndTimeValue] = React.useState<string>(() => {
      const date = value?.to || defaultValue?.to;
      if (date) {
        return format(date, timeFormat, { locale });
      }
      return "00:00";
    });

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedRange(value);
        if (value?.from) {
          setStartTimeValue(format(value.from, timeFormat, { locale }));
        }
        if (value?.to) {
          setEndTimeValue(format(value.to, timeFormat, { locale }));
        }
      }
    }, [value, timeFormat, locale]);

    const handleRangeSelect = (range: DateRange | undefined) => {
      if (range?.from) {
        // Preserve time from existing start date or use current time value
        const [hours, minutes] = startTimeValue.split(':').map(Number);
        const newFrom = set(range.from, { hours: hours || 0, minutes: minutes || 0, seconds: 0 });
        range.from = newFrom;
      }
      if (range?.to) {
        // Preserve time from existing end date or use current time value
        const [hours, minutes] = endTimeValue.split(':').map(Number);
        const newTo = set(range.to, { hours: hours || 0, minutes: minutes || 0, seconds: 0 });
        range.to = newTo;
      }
      setSelectedRange(range);
      onChange?.(range);
    };

    const handleStartTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newTimeValue = event.target.value;
      setStartTimeValue(newTimeValue);

      if (selectedRange?.from) {
        const [hours, minutes] = newTimeValue.split(':').map(Number);
        if (!isNaN(hours) && !isNaN(minutes)) {
          const newFrom = set(selectedRange.from, { hours, minutes, seconds: 0 });
          const newRange: DateRange = {
            from: newFrom,
            to: selectedRange.to,
          };
          setSelectedRange(newRange);
          onChange?.(newRange);
        }
      }
    };

    const handleEndTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const newTimeValue = event.target.value;
      setEndTimeValue(newTimeValue);

      if (selectedRange?.to) {
        const [hours, minutes] = newTimeValue.split(':').map(Number);
        if (!isNaN(hours) && !isNaN(minutes)) {
          const newTo = set(selectedRange.to, { hours, minutes, seconds: 0 });
          const newRange: DateRange = {
            from: selectedRange.from,
            to: newTo,
          };
          setSelectedRange(newRange);
          onChange?.(newRange);
        }
      }
    };

    const displayValue = React.useMemo(() => {
      if (!selectedRange?.from) return "";
      const startStr = `${format(selectedRange.from, dateFormat, { locale })} ${format(selectedRange.from, timeFormat, { locale })}`;
      if (selectedRange.from && !selectedRange.to) {
        return startStr;
      }
      if (selectedRange.from && selectedRange.to) {
        const endStr = `${format(selectedRange.to, dateFormat, { locale })} ${format(selectedRange.to, timeFormat, { locale })}`;
        return `${startStr} - ${endStr}`;
      }
      return "";
    }, [selectedRange, dateFormat, timeFormat, locale]);

    const inputPlaceholder = placeholder || label || "Select date range";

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
          <div className="p-4 space-y-4">
            <Calendar
              mode="range"
              selected={selectedRange}
              onSelect={handleRangeSelect}
              disabled={(date) => {
                if (minDate && date < minDate) return true;
                if (maxDate && date > maxDate) return true;
                return false;
              }}
              numberOfMonths={numberOfMonths}
              minimumLength={minimumLength}
              maximumLength={maximumLength}
              locale={locale}
              initialFocus
            />
            <div className="flex items-center gap-4 border-t pt-4">
              <div className="flex items-center gap-2 flex-1">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground mb-1 block">Start Time</label>
                  <Input
                    type="time"
                    value={startTimeValue}
                    onChange={handleStartTimeChange}
                    className="w-full"
                    placeholder={timeFormat}
                    disabled={!selectedRange?.from}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 flex-1">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <label className="text-xs text-muted-foreground mb-1 block">End Time</label>
                  <Input
                    type="time"
                    value={endTimeValue}
                    onChange={handleEndTimeChange}
                    className="w-full"
                    placeholder={timeFormat}
                    disabled={!selectedRange?.to}
                  />
                </div>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }
);

DateTimeRangePicker.displayName = "DateTimeRangePicker";

export { DateTimeRangePicker };

