import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

// Custom Caption component with month/year selectors
function CustomCaption(props: { displayMonth: Date; onMonthChange?: (month: Date) => void }) {
  const { displayMonth, onMonthChange } = props;
  const [monthOpen, setMonthOpen] = React.useState(false);
  const [yearOpen, setYearOpen] = React.useState(false);

  const currentMonth = displayMonth.getMonth();
  const currentYear = displayMonth.getFullYear();

  // Generate month options
  const months = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(currentYear, i, 1);
    return {
      value: i.toString(),
      label: format(date, "MMMM"),
    };
  });

  // Generate year options (current year ± 50 years for quick navigation)
  const currentYearNum = new Date().getFullYear();
  const years = Array.from({ length: 101 }, (_, i) => {
    const year = currentYearNum - 50 + i;
    return {
      value: year.toString(),
      label: year.toString(),
    };
  });

  const handleMonthChange = (monthValue: string) => {
    const newMonth = parseInt(monthValue, 10);
    const newDate = new Date(currentYear, newMonth, 1);
    onMonthChange?.(newDate);
    setMonthOpen(false);
  };

  const handleYearChange = (yearValue: string) => {
    const newYear = parseInt(yearValue, 10);
    const newDate = new Date(newYear, currentMonth, 1);
    onMonthChange?.(newDate);
    setYearOpen(false);
  };

  const handlePreviousMonth = () => {
    const newDate = new Date(currentYear, currentMonth - 1, 1);
    onMonthChange?.(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentYear, currentMonth + 1, 1);
    onMonthChange?.(newDate);
  };

  return (
    <div className="flex justify-center items-center gap-2 pt-1 relative">
      <button
        type="button"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 hover:bg-accent transition-all absolute left-1"
        )}
        onClick={handlePreviousMonth}
        aria-label="Previous month"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-1">
        <Select
          value={currentMonth.toString()}
          onValueChange={handleMonthChange}
          open={monthOpen}
          onOpenChange={setMonthOpen}
        >
          <SelectTrigger className="h-7 px-2 text-sm font-medium border-none shadow-none hover:bg-accent/50 focus:ring-0">
            <SelectValue>{format(displayMonth, "MMMM")}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {months.map((month) => (
              <SelectItem key={month.value} value={month.value}>
                {month.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={currentYear.toString()}
          onValueChange={handleYearChange}
          open={yearOpen}
          onOpenChange={setYearOpen}
        >
          <SelectTrigger className="h-7 px-2 text-sm font-medium border-none shadow-none hover:bg-accent/50 focus:ring-0">
            <SelectValue>{currentYear}</SelectValue>
          </SelectTrigger>
          <SelectContent className="max-h-[200px]">
            {years.map((year) => (
              <SelectItem key={year.value} value={year.value}>
                {year.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <button
        type="button"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 hover:bg-accent transition-all absolute right-1"
        )}
        onClick={handleNextMonth}
        aria-label="Next month"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function Calendar({ className, classNames, showOutsideDays = true, month, onMonthChange, ...props }: CalendarProps) {
  const [internalMonth, setInternalMonth] = React.useState(month || new Date());

  React.useEffect(() => {
    if (month) {
      setInternalMonth(month);
    }
  }, [month]);

  const handleMonthChange = (newMonth: Date) => {
    setInternalMonth(newMonth);
    onMonthChange?.(newMonth);
  };

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      month={internalMonth}
      onMonthChange={handleMonthChange}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "hidden", // Hide default caption label
        nav: "hidden", // Hide default nav buttons (we use custom caption)
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 hover:bg-accent transition-all",
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-range-start)]:rounded-l-md [&:has([aria-selected].day-outside)]:bg-primary/20 [&:has([aria-selected])]:bg-primary/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20 [&:has(.day-today)]:z-10",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100 transition-all duration-200 ease-in-out calendar-day-hover"
        ),
        day_range_start: "day-range-start rounded-tl-md rounded-bl-md",
        day_range_end: "day-range-end rounded-tr-md rounded-br-md",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-md transition-all duration-200 ease-in-out",
        day_today: "day-today font-semibold rounded-md relative z-10",
        day_outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-primary/20 aria-selected:text-primary-foreground",
        day_disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
        day_range_middle: "aria-selected:bg-primary/20 aria-selected:text-primary-foreground rounded-none",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
        Caption: (props) => <CustomCaption {...props} onMonthChange={handleMonthChange} />,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
