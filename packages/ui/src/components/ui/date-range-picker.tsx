import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface DateRangePickerProps {
  label: string;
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
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(
      value || defaultValue
    );

    React.useEffect(() => {
      if (value !== undefined) {
        setSelectedRange(value);
      }
    }, [value]);

    const handleSelect = (range: DateRange | undefined) => {
      setSelectedRange(range);
      onChange?.(range);
      // Don't auto-close to allow users to make changes
    };

    const displayValue = React.useMemo(() => {
      if (!selectedRange?.from) return "";
      if (selectedRange.from && !selectedRange.to) {
        return format(selectedRange.from, dateFormat);
      }
      if (selectedRange.from && selectedRange.to) {
        return `${format(selectedRange.from, dateFormat)} - ${format(selectedRange.to, dateFormat)}`;
      }
      return "";
    }, [selectedRange, dateFormat]);

    const inputPlaceholder = placeholder || label;

    // Determine if we're selecting start (only from) or end (only to)
    const isSelectingStart = selectedRange?.from && !selectedRange?.to;
    const isSelectingEnd = selectedRange?.to && !selectedRange?.from;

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
            initialFocus
            modifiers={{
              // Custom modifier to detect start-only selection
              'range-start-only': isSelectingStart ? [selectedRange.from!] : [],
              // Custom modifier to detect end-only selection
              'range-end-only': isSelectingEnd ? [selectedRange.to!] : [],
            }}
            modifiersClassNames={{
              // When only start date is selected, apply left corner radius
              'range-start-only': "day-range-start-only",
              // When only end date is selected, apply right corner radius
              'range-end-only': "day-range-end-only",
            }}
          />
        </PopoverContent>
      </Popover>
    );
  }
);

DateRangePicker.displayName = "DateRangePicker";

export { DateRangePicker };

