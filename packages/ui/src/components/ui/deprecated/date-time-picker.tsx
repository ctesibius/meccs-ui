import * as React from "react";
import { format, Locale, set } from "date-fns";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { setTime } from "@/lib/dateUtils";

export interface DateTimePickerProps {
  label: string;
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date | undefined) => void;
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
  locale?: Locale;
}

const DateTimePicker = React.forwardRef<HTMLInputElement, DateTimePickerProps>(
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
      locale,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
      value || defaultValue
    );
    const [timeValue, setTimeValue] = React.useState<string>(() => {
      const date = value || defaultValue;
      if (date) {
        return format(date, timeFormat, { locale });
      }
      return "00:00";
    });

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedDate(value);
        if (value) {
          setTimeValue(format(value, timeFormat, { locale }));
        }
      }
    }, [value, timeFormat, locale]);

    const handleDateSelect = (date: Date | undefined) => {
      if (date) {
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
        setSelectedDate(undefined);
        onChange?.(undefined);
      }
    };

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

    const displayValue = React.useMemo(() => {
      if (!selectedDate) return "";
      return `${format(selectedDate, dateFormat, { locale })} ${format(selectedDate, timeFormat, { locale })}`;
    }, [selectedDate, dateFormat, timeFormat, locale]);

    const inputPlaceholder = placeholder || label;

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
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={(date) => {
                if (minDate && date < minDate) return true;
                if (maxDate && date > maxDate) return true;
                return false;
              }}
              locale={locale}
              initialFocus
            />
            <div className="flex items-center gap-2 border-t pt-4">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <Input
                type="time"
                value={timeValue}
                onChange={handleTimeChange}
                className="w-32"
                placeholder={timeFormat}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  }
);

DateTimePicker.displayName = "DateTimePicker";

export { DateTimePicker };

