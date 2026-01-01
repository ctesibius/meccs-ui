import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { format, getDate, differenceInDays, startOfDay, isSameDay, isAfter, isBefore, Locale } from "date-fns";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { isRangeLengthValid, mergeModifiers, setTime, isSelectable } from "@/lib/dateUtils";
import { useDetectTouch } from "@/hooks/use-detect-touch";
import { toast } from "sonner";

// Constants for focus management
export const START_DATE = 'start' as const;
export const END_DATE = 'end' as const;
export type FocusType = typeof START_DATE | typeof END_DATE | null;

export interface CalendarProps extends Omit<React.ComponentProps<typeof DayPicker>, 'locale'> {
  // Range length validation
  minimumLength?: number;
  maximumLength?: number;
  // Focus management
  focus?: FocusType;
  onFocusChange?: (focus: FocusType) => void;
  // Touch support
  touchDragEnabled?: boolean;
  // Locale support
  locale?: Locale;
}

// Calendar-specific styles
const calendarStyles = `
  /* Calendar container - ensure it fits content and doesn't overflow */
  .rdp {
    width: fit-content;
    max-width: 100%;
    overflow: visible;
  }

  /* Months container - fit content */
  .rdp-months {
    width: fit-content;
    max-width: 100%;
  }

  /* Month container - fit content */
  .rdp-month {
    width: fit-content;
    min-width: fit-content;
  }

  /* Table - ensure it doesn't overflow */
  .rdp-table {
    width: 100%;
    table-layout: fixed;
  }

  /* Reset button styles - use plain styling for calendar days */
  .rdp-day {
    position: relative;
    box-sizing: border-box;
    color: var(--foreground) !important;
    cursor: pointer;
    font-size: 0.875rem;
    text-align: center;
    align-items: center;
    display: flex;
    justify-content: center;
    background-color: transparent !important;
    border: none !important;
    padding: 0 !important;
    margin: 0 !important;
    width: 2.25rem;
    height: 2.25rem;
    z-index: 1; /* Button content above pseudo-elements */
  }

  .rdp-day:hover {
    background-color: transparent !important;
  }

  .rdp-day:focus {
    background-color: transparent !important;
    outline: none;
  }

  /* Base pseudo-elements - ::before for filled background, ::after for border ring */
  .rdp-day::before,
  .rdp-day::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 9999px;
    opacity: 0;
    box-sizing: border-box;
    pointer-events: none;
  }

  /* ::before - Filled background for selected (100% opacity) - behind text */
  .rdp-day::before {
    background-color: var(--primary);
    z-index: -1;
    transition: opacity 150ms ease;
  }

  /* ::after - Border ring for hover - behind text */
  .rdp-day::after {
    border: 2px solid var(--primary);
    transform: scale(0.95);
    z-index: -1;
    transition: opacity 150ms ease, transform 150ms ease, box-shadow 150ms ease;
  }

  /* Hover - show border ring (hollow circle) with 50% opacity, shadow, and subtle glow */
  .rdp-day:not([aria-selected="true"]):not(.day-disabled):not(:disabled):hover::after {
    opacity: 0.5;
    transform: scale(1);
    box-shadow:
      0 1px 2px 0 color-mix(in oklch, var(--primary) 30%, transparent),
      0 0 0 1px color-mix(in oklch, var(--primary) 20%, transparent);
  }

  /* Selected - show filled background (full circle) */
  .rdp-day[aria-selected="true"]::before {
    opacity: 1;
  }

  /* Selected - white text that's always visible */
  .rdp-day[aria-selected="true"] {
    color: var(--primary-foreground) !important;
  }

  /* All children and text nodes get white color when selected */
  .rdp-day[aria-selected="true"] *,
  .rdp-day[aria-selected="true"]::first-letter {
    color: var(--primary-foreground) !important;
  }

  /* Ensure date number is visible on first-of-month when selected */
  .rdp-day.first-of-month[aria-selected="true"] > *:not(.rdp-day_month-label) {
    color: var(--primary-foreground) !important;
    z-index: 2;
  }

  /* Selected hover - secondary color border with button-like effect */
  .rdp-day[aria-selected="true"]:hover::after {
    border-color: var(--secondary);
    background-color: color-mix(in oklch, var(--secondary) 15%, transparent);
    opacity: 1;
    transform: scale(1);
    box-shadow:
      0 1px 0 0 color-mix(in oklch, oklch(1 0 0) 15%, transparent) inset,
      0 1px 2px 0 color-mix(in oklch, oklch(0 0 0) 7.5%, transparent),
      0 0 0 1px color-mix(in oklch, var(--secondary) 30%, transparent);
  }

  /* ============================================
     RANGE SELECTION - Complete Overhaul
     ============================================ */

  /* Single selected date - FULLY ROUNDED (not in range, not preview) */
  .rdp-day[aria-selected="true"]:not(.day-range-start):not(.day-range-end):not(.day-range-middle):not(.day-range-start-only):not(.day-range-end-only):not(.day-range-preview-start):not(.day-range-preview-middle):not(.day-range-preview-end)::before {
    border-radius: 9999px !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* Range Start - left rounded, right square (when range is complete) - 100% filled */
  .rdp-day.day-range-start:not(.day-range-start-only)::before {
    border-top-right-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
    border-top-left-radius: 9999px !important;
    border-bottom-left-radius: 9999px !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* Range End - right rounded, left square (when range is complete) - 100% filled */
  .rdp-day.day-range-end:not(.day-range-end-only):not(.day-range-start)::before {
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    border-top-right-radius: 9999px !important;
    border-bottom-right-radius: 9999px !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* Same date range (start === end) - FULLY ROUNDED like single selection */
  /* This handles when user selects the same date for both start and end */
  /* MUST come AFTER range-start/range-end rules to override them */
  .rdp-day.day-range-same-date::before,
  /* Also handle when react-day-picker applies both start and end classes (same date) */
  .rdp-day.day-range-start.day-range-end::before {
    border-radius: 9999px !important;
    border-top-left-radius: 9999px !important;
    border-bottom-left-radius: 9999px !important;
    border-top-right-radius: 9999px !important;
    border-bottom-right-radius: 9999px !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* First selection in range (start-only or end-only) - FULLY ROUNDED like single selection */
  /* MUST come AFTER range-start/range-end rules to override them when both classes are present */
  .rdp-day.day-range-start-only::before,
  .rdp-day.day-range-end-only::before,
  /* Handle case where react-day-picker applies both start and end classes for single date */
  .rdp-day.day-range-start-only.day-range-end::before,
  .rdp-day.day-range-end-only.day-range-start::before {
    border-radius: 9999px !important;
    border-top-left-radius: 9999px !important;
    border-bottom-left-radius: 9999px !important;
    border-top-right-radius: 9999px !important;
    border-bottom-right-radius: 9999px !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* Range Middle - 100% filled square for continuous background between start and end */
  /* Middle dates must ALWAYS be square (no radius) to create seamless fill */
  .rdp-day.day-range-middle::before {
    border-radius: 0 !important;
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    border-top-right-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
    opacity: 1 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  /* Hover preview - lighter opacity for preview range */
  /* MUST override selected styles with higher specificity */
  /* When date is selected AND in preview, preview styling takes precedence */
  .rdp-day.day-range-preview-start::before,
  .rdp-day.day-range-preview-start.day-range-start::before,
  .rdp-day.day-range-preview-middle::before,
  .rdp-day.day-range-preview-end::before,
  .rdp-day.day-range-preview-end.day-range-end::before {
    opacity: 0.5 !important;
    background-color: var(--primary) !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    height: 100% !important;
  }

  .rdp-day.day-range-preview-start::before,
  .rdp-day.day-range-preview-start.day-range-start::before {
    border-top-right-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
    border-top-left-radius: 9999px !important;
    border-bottom-left-radius: 9999px !important;
  }

  .rdp-day.day-range-preview-end::before,
  .rdp-day.day-range-preview-end.day-range-end::before {
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    border-top-right-radius: 9999px !important;
    border-bottom-right-radius: 9999px !important;
  }

  .rdp-day.day-range-preview-middle::before {
    border-radius: 0 !important;
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
    border-top-right-radius: 0 !important;
    border-bottom-right-radius: 0 !important;
  }

  /* Today - bold font */
  .rdp-day.day-today {
    font-weight: 600;
  }

  /* Disabled - no hover */
  .rdp-day.day-disabled::after,
  .rdp-day:disabled::after {
    content: none;
  }

  .rdp-day.day-disabled,
  .rdp-day:disabled {
    cursor: default;
    pointer-events: none;
    color: var(--muted-foreground);
    opacity: 0.5;
  }

  /* Outside month - muted */
  .rdp-day.day-outside {
    color: var(--muted-foreground);
    opacity: 0.5;
  }

  /* Month label styling - shown on 1st of month */
  .rdp-day-has-month-label {
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 0.125rem;
    align-items: center;
  }

  .rdp-day_month-label {
    position: relative;
    color: var(--muted-foreground);
    font-size: 0.5rem;
    line-height: 1;
    text-transform: uppercase;
    font-weight: 500;
    z-index: 2;
    pointer-events: none;
    text-align: center;
    display: block;
    width: 100%;
    margin-bottom: 0.125rem;
  }

  /* Month label on selected dates - ensure visibility */
  .rdp-day[aria-selected="true"] .rdp-day_month-label {
    color: var(--primary-foreground);
    opacity: 0.9;
  }

  /* Month label - positioned at top, date number below */
  .rdp-day.first-of-month .rdp-day_month-label {
    position: absolute;
    top: 0.125rem;
    left: 0;
    right: 0;
    color: var(--muted-foreground);
    font-size: 0.5rem;
    line-height: 1;
    text-transform: uppercase;
    font-weight: 500;
    z-index: 3;
    pointer-events: none;
    text-align: center;
    display: block;
    width: 100%;
  }

  .rdp-day.first-of-month[aria-selected="true"] .rdp-day_month-label {
    color: var(--primary-foreground);
    opacity: 0.9;
  }

  /* Adjust layout for 1st of month - ensure date number is visible below label */
  .rdp-day.first-of-month {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top: 0.5rem;
    position: relative;
  }

  /* Ensure date number text is visible and positioned correctly below label */
  .rdp-day.first-of-month > *:not(.rdp-day_month-label) {
    position: relative;
    z-index: 2;
    margin-top: 0.25rem;
    line-height: 1;
  }
`;

// Custom Caption component with month/year selectors
function CustomCaption(props: { displayMonth: Date; onMonthChange?: (month: Date) => void; locale?: Locale }) {
  const { displayMonth, onMonthChange, locale } = props;
  const [monthOpen, setMonthOpen] = React.useState(false);
  const [yearOpen, setYearOpen] = React.useState(false);

  const currentMonth = displayMonth.getMonth();
  const currentYear = displayMonth.getFullYear();

  // Generate month options
  const months = Array.from({ length: 12 }, (_, i) => {
    const date = new Date(currentYear, i, 1);
    return {
      value: i.toString(),
      label: format(date, "MMMM", { locale }),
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
            <SelectValue>{format(displayMonth, "MMMM", { locale })}</SelectValue>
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

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  month,
  onMonthChange,
  minimumLength = 0,
  maximumLength,
  focus,
  onFocusChange,
  touchDragEnabled = false,
  locale,
  ...props
}: CalendarProps) {
  const calendarRef = React.useRef<HTMLDivElement>(null);
  const [internalMonth, setInternalMonth] = React.useState(month || new Date());
  const [hoveredDate, setHoveredDate] = React.useState<Date | undefined>();
  const isTouch = useDetectTouch();

  // Touch drag state
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStartDate, setDragStartDate] = React.useState<Date | null>(null);
  const [dragCurrentDate, setDragCurrentDate] = React.useState<Date | null>(null);

  React.useEffect(() => {
    if (month) {
      setInternalMonth(month);
    }
  }, [month]);

  const handleMonthChange = (newMonth: Date) => {
    setInternalMonth(newMonth);
    onMonthChange?.(newMonth);
  };

  // Add month label as actual DOM element to first-of-month buttons after render
  React.useEffect(() => {
    // Use a small delay to ensure DOM is updated after react-day-picker renders
    const timeoutId = setTimeout(() => {
      // Scope query to this calendar instance only
      // Find the .rdp container that contains this calendar's ref
      // DayPicker renders .rdp directly, so we need to find it within our ref container
      // The ref is on a div wrapper, so .rdp should be a child
      const calendarElement = calendarRef.current?.querySelector('.rdp') ||
                               (calendarRef.current?.classList.contains('rdp') ? calendarRef.current : null) ||
                               null;

      // Use scoped query if calendar element found, otherwise fallback to document (shouldn't happen)
      const firstOfMonthButtons = calendarElement
        ? calendarElement.querySelectorAll('.rdp-day.first-of-month')
        : document.querySelectorAll('.rdp-day.first-of-month');

      firstOfMonthButtons.forEach((button, index) => {
        const buttonElement = button as HTMLElement;

        // Remove existing label to avoid duplicates
        const existingLabel = buttonElement.querySelector('.rdp-day_month-label');
        if (existingLabel) {
          existingLabel.remove();
        }

        // Get the actual date from the button
        const ariaLabel = buttonElement.getAttribute('aria-label');
        const nameAttr = buttonElement.getAttribute('name');
        const dataDate = buttonElement.getAttribute('data-date');
        let date: Date | null = null;

        // Try to parse date from aria-label (format: "Choose Monday, December 1, 2025" or similar)
        if (ariaLabel) {
          // More flexible regex to match various date formats
          // Matches: "Choose Monday, December 1, 2025" or "Monday, December 1, 2025" etc.
          const dateMatch = ariaLabel.match(/(?:Choose\s+)?\w+,\s+(\w+)\s+(\d+),?\s+(\d{4})/i);
          if (dateMatch) {
            const [, monthName, day, year] = dateMatch;
            try {
              // Try to parse the month name
              const tempDate = new Date(`${monthName} 1, ${year}`);
              if (!isNaN(tempDate.getTime())) {
                const monthIndex = tempDate.getMonth();
                date = new Date(parseInt(year), monthIndex, parseInt(day));
              }
            } catch (e) {
              // Ignore parsing errors
            }
          }
        }

        // Get button text (the date number) - remove month label text if it was present
        let buttonText = buttonElement.textContent?.trim() || '';
        // Remove any month label text that might still be in the text content
        buttonText = buttonText.replace(/[A-Z]{3}\s*/i, '').trim();
        buttonText = buttonText.replace(/[^\d]/g, '');

        if (!buttonText || buttonText !== '1') {
          // Skip if not the 1st
          return;
        }

        // Check if button has "day-outside" class (dates from previous/next month)
        const isOutsideMonth = buttonElement.classList.contains('day-outside');

        // If aria-label parsing succeeded, use that date (it's accurate even for outside dates)
        // Only use fallback logic if aria-label parsing failed
        if (!date || isNaN(date.getTime())) {
          // Try to get date from name attribute (react-day-picker sets this to ISO date string)
          if (nameAttr && nameAttr.startsWith('day-')) {
            const isoDateStr = nameAttr.replace('day-', '');
            const parsedFromName = new Date(isoDateStr);
            if (!isNaN(parsedFromName.getTime())) {
              date = parsedFromName;
            }
          }

          // Try data-date attribute as another fallback
          if ((!date || isNaN(date.getTime())) && dataDate) {
            const parsedFromDataDate = new Date(dataDate);
            if (!isNaN(parsedFromDataDate.getTime())) {
              date = parsedFromDataDate;
            }
          }

          // If still no date, use position-based fallback (last resort)
          if (!date || isNaN(date.getTime())) {
            // Find which month panel this button belongs to
            // Try multiple selectors - react-day-picker might use different class names
            let monthContainer = buttonElement.closest('.rdp-month') as HTMLElement | null;
            if (!monthContainer) {
              // Try finding parent table and then its container
              const table = buttonElement.closest('table');
              if (table) {
                monthContainer = table.closest('[class*="month"]') as HTMLElement | null;
              }
            }
            if (!monthContainer) {
              // Try finding by going up to table, then to its parent
              const table = buttonElement.closest('table');
              if (table && table.parentElement) {
                monthContainer = table.parentElement as HTMLElement;
              }
            }

            let panelMonth: Date | null = null;

            if (monthContainer) {
              // Try to extract month from caption's Select components
              // First try finding caption within monthContainer
              let caption = monthContainer.querySelector('.rdp-caption') as HTMLElement | null;

              // If not found, try finding by going up from table to find caption
              if (!caption) {
                const table = buttonElement.closest('table');
                if (table && table.parentElement) {
                  // The caption should be a sibling of the table or in the parent
                  const tableParent = table.parentElement;
                  caption = tableParent.querySelector('.rdp-caption') as HTMLElement | null;

                  // If still not found, try finding in the parent's parent (month container)
                  if (!caption && tableParent.parentElement) {
                    caption = tableParent.parentElement.querySelector('.rdp-caption') as HTMLElement | null;
                  }
                }
              }

              if (caption) {
                // Find all SelectTrigger elements (there should be 2: month and year)
                // Try multiple selectors - SelectTrigger might be a button or have different structure
                let selectTriggers = caption.querySelectorAll('button[role="combobox"]');
                if (selectTriggers.length === 0) {
                  // Try finding buttons without role attribute
                  selectTriggers = caption.querySelectorAll('button');
                }
                if (selectTriggers.length === 0) {
                  // Try finding by data attributes or classes
                  selectTriggers = caption.querySelectorAll('[data-radix-collection-item], [class*="select-trigger"]');
                }

                let monthName: string | null = null;
                let yearStr: string | null = null;

                // The first SelectTrigger should be the month selector
                if (selectTriggers.length > 0) {
                  const monthTrigger = selectTriggers[0] as HTMLElement;
                  // Get text content, excluding icon elements
                  const monthTriggerClone = monthTrigger.cloneNode(true) as HTMLElement;
                  monthTriggerClone.querySelectorAll('svg, [class*="icon"], [class*="Icon"]').forEach(el => el.remove());
                  monthName = monthTriggerClone.textContent?.trim() || null;
                }

                // The second SelectTrigger should be the year selector
                if (selectTriggers.length > 1) {
                  const yearTrigger = selectTriggers[1] as HTMLElement;
                  // Get text content, excluding icon elements
                  const yearTriggerClone = yearTrigger.cloneNode(true) as HTMLElement;
                  yearTriggerClone.querySelectorAll('svg, [class*="icon"], [class*="Icon"]').forEach(el => el.remove());
                  yearStr = yearTriggerClone.textContent?.trim() || null;
                }

                if (monthName && yearStr) {
                  try {
                    const tempDate = new Date(`${monthName} 1, ${yearStr}`);
                    if (!isNaN(tempDate.getTime())) {
                      panelMonth = new Date(tempDate.getFullYear(), tempDate.getMonth(), 1);
                    }
                  } catch (e) {
                    // Ignore parsing errors
                  }
                }
              }

              // If caption parsing failed, use panel indicator classes as fallback
              // In 2-panel calendars, rdp-caption_start = first panel, rdp-caption_end = second panel
              if (!panelMonth || isNaN(panelMonth.getTime())) {
                const table = buttonElement.closest('table');
                const tableParent = table?.parentElement;
                const tableParentClasses = tableParent?.className || '';

                // Check if this is the second panel (rdp-caption_end)
                if (tableParentClasses.includes('rdp-caption_end') && !tableParentClasses.includes('rdp-caption_start')) {
                  // Second panel = internalMonth + 1 month
                  panelMonth = new Date(internalMonth.getFullYear(), internalMonth.getMonth() + 1, 1);
                } else if (tableParentClasses.includes('rdp-caption_start') && !tableParentClasses.includes('rdp-caption_end')) {
                  // First panel = internalMonth
                  panelMonth = new Date(internalMonth.getFullYear(), internalMonth.getMonth(), 1);
                } else {
                  // Try to find first non-outside day in this month container
                  const firstNonOutsideDay = monthContainer.querySelector('.rdp-day:not(.day-outside)') as HTMLElement;
                  if (firstNonOutsideDay) {
                    // Try to get date from aria-label of first non-outside day
                    const firstDayAriaLabel = firstNonOutsideDay.getAttribute('aria-label');
                    if (firstDayAriaLabel) {
                      const dateMatch = firstDayAriaLabel.match(/(?:Choose\s+)?\w+,\s+(\w+)\s+(\d+),?\s+(\d{4})/i);
                      if (dateMatch) {
                        const [, monthName, day, year] = dateMatch;
                        try {
                          const tempDate = new Date(`${monthName} 1, ${year}`);
                          if (!isNaN(tempDate.getTime())) {
                            panelMonth = new Date(tempDate.getFullYear(), tempDate.getMonth(), 1);
                          }
                        } catch (e) {
                          // Ignore parsing errors
                        }
                      }
                    }
                  }
                }
              }
            }

            // Use panel month if found, otherwise fall back to internalMonth
            const baseMonth = panelMonth && !isNaN(panelMonth.getTime()) ? panelMonth : internalMonth;

            // Check position in calendar grid to determine if it's previous or next month
            const cell = buttonElement.closest('td');
            const row = cell?.parentElement;
            const allRows = row ? Array.from(row.parentElement?.children || []) : [];
            const rowIndex = allRows.indexOf(row as Element);
            const cells = row ? Array.from(row.children) : [];
            const cellIndex = cells.indexOf(cell as Element);

            if (isOutsideMonth) {
              // Determine if it's previous or next month based on position
              // First row with outside dates are usually previous month
              // Last row with outside dates are usually next month
              const isFirstRow = rowIndex === 0;
              const isLastRow = rowIndex === allRows.length - 1;

              if (isFirstRow) {
                // First row outside dates are from previous month
                const prevMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() - 1, 1);
                date = prevMonth;
              } else if (isLastRow) {
                // Last row outside dates are from next month
                const nextMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1);
                date = nextMonth;
              } else {
                // Middle rows: check cell position - left side likely previous, right side likely next
                // But for 1st of month, if it's outside, it's more likely next month if in later columns
                if (cellIndex < 2) {
                  // Very left - previous month
                  const prevMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() - 1, 1);
                  date = prevMonth;
                } else {
                  // Right side or middle - next month (more common for 1st of month)
                  const nextMonth = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1);
                  date = nextMonth;
                }
              }
            } else {
              // Current month - use the panel's month
              date = new Date(baseMonth.getFullYear(), baseMonth.getMonth(), 1);
            }
          }
        }

        // Only add label if this is actually the 1st of the month
        if (date && getDate(date) === 1) {
          // Use the parsed date to determine the month label - don't compare against internalMonth
          // In multi-panel calendars, each panel can have a different month
          const monthLabel = format(date, "LLL");
          const dateMonth = format(date, "MMMM yyyy");

          // Create and insert month label span
          const labelSpan = document.createElement('span');
          labelSpan.className = 'rdp-day_month-label';
          labelSpan.textContent = monthLabel;
          labelSpan.setAttribute('data-month-label', monthLabel);

          // Insert at the beginning of button content
          buttonElement.insertBefore(labelSpan, buttonElement.firstChild);
        }
      });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [internalMonth, props.mode, props.selected]);

  // Detect if we're in range mode with only start or end selected
  const isRangeMode = props.mode === "range";
  const selectedRange = isRangeMode && props.selected && typeof props.selected === "object" && "from" in props.selected
    ? props.selected as { from?: Date; to?: Date }
    : null;
  // In range mode, you always select 'from' first, then 'to'
  // isSelectingStart: only 'from' is selected (waiting for 'to')
  // isSelectingEnd: only 'to' is selected (waiting for 'from') - this is rare but possible if user clears selection
  const isSelectingStart = selectedRange?.from && !selectedRange?.to;
  const isSelectingEnd = selectedRange?.to && !selectedRange?.from;

  // Touch drag range calculation
  const dragRange = React.useMemo(() => {
    if (!isDragging || !dragStartDate || !dragCurrentDate) return null;

    const start = startOfDay(dragStartDate);
    const end = startOfDay(dragCurrentDate);

    // Determine which is start and which is end based on date order
    if (start <= end) {
      return { from: start, to: end };
    } else {
      return { from: end, to: start };
    }
  }, [isDragging, dragStartDate, dragCurrentDate]);

  // Hover preview logic - show preview range while hovering or dragging
  const displayedStartDate = React.useMemo(() => {
    // During drag, use drag range
    if (isDragging && dragRange) {
      return dragRange.from;
    }
    // During hover - show preview when we have end date but no start date (backward selection)
    // If user has end selected and hovers before it, show preview with hovered date as start
    if (!selectedRange?.from && selectedRange?.to && hoveredDate && !isSameDay(hoveredDate, selectedRange.to)) {
      return hoveredDate;
    }
    // During hover - show preview when we have start date but hovered date is before it (backward selection from first click)
    // react-day-picker sets first click as 'from', so if user clicks date 10 first, it's selectedRange.from
    // When hovering over date 1 (before date 10), we want to show preview with date 1 as start and date 10 as end
    if (selectedRange?.from && !selectedRange?.to && hoveredDate && isBefore(hoveredDate, selectedRange.from) && !isSameDay(hoveredDate, selectedRange.from)) {
      return hoveredDate;
    }
    // During hover with focus (when selecting start date first)
    if (focus === START_DATE && !selectedRange?.from && selectedRange?.to && hoveredDate && !isSameDay(hoveredDate, selectedRange.to)) {
      return hoveredDate;
    }
    // Normal selection
    return selectedRange?.from ? startOfDay(selectedRange.from) : undefined;
  }, [isDragging, dragRange, focus, selectedRange, hoveredDate]);

  const displayedEndDate = React.useMemo(() => {
    // During drag, use drag range
    if (isDragging && dragRange) {
      return dragRange.to;
    }
    // During hover - show preview when we have end date but no start date (backward selection)
    // If user has end selected and hovers before it, use the selected end as displayed end
    if (!selectedRange?.from && selectedRange?.to && hoveredDate && !isSameDay(hoveredDate, selectedRange.to)) {
      return selectedRange.to;
    }
    // During hover - show preview when we have start date but hovered date is before it (backward selection from first click)
    // react-day-picker sets first click as 'from', so if user clicks date 10 first, it's selectedRange.from
    // When hovering over date 1 (before date 10), we want to show preview with date 1 as start and date 10 as end
    if (selectedRange?.from && !selectedRange?.to && hoveredDate && isBefore(hoveredDate, selectedRange.from) && !isSameDay(hoveredDate, selectedRange.from)) {
      return selectedRange.from;
    }
    // During hover - show preview when we have start date but no end date (forward selection)
    // This works regardless of focus state - if user has start selected and hovers, show preview
    // Only if hovered date is AFTER the selected from date (forward selection)
    if (!selectedRange?.to && selectedRange?.from && hoveredDate && isAfter(hoveredDate, selectedRange.from) && !isSameDay(hoveredDate, selectedRange.from)) {
      return hoveredDate;
    }
    // During hover with focus (when selecting end date first)
    if (focus === END_DATE && !selectedRange?.to && selectedRange?.from && hoveredDate && !isSameDay(hoveredDate, selectedRange.from)) {
      return hoveredDate;
    }
    // Normal selection
    return selectedRange?.to ? startOfDay(selectedRange.to) : undefined;
  }, [isDragging, dragRange, focus, selectedRange, hoveredDate]);

  // Determine if we're in a multi-day range (for immediate transition)
  const isMultiDayRange = React.useMemo(() => {
    if (isDragging && dragRange) {
      const days = differenceInDays(dragRange.to, dragRange.from);
      return days >= 1; // 1 day difference means 2 days total
    }
    if (displayedStartDate && displayedEndDate) {
      const days = differenceInDays(displayedEndDate, displayedStartDate);
      return days >= 1;
    }
    return false;
  }, [isDragging, dragRange, displayedStartDate, displayedEndDate]);

  // Touch drag handlers - attach to calendar day buttons
  React.useEffect(() => {
    if (!isRangeMode || !touchDragEnabled || !isTouch) return;

    const calendarElement = document.querySelector('.rdp');
    if (!calendarElement) return;

    // Helper to get date from a day button element
    const getDateFromElement = (element: HTMLElement): Date | null => {
      const ariaLabel = element.getAttribute('aria-label');
      const nameAttr = element.getAttribute('name');
      const dataDate = element.getAttribute('data-date');

      // Try aria-label first (most reliable)
      if (ariaLabel) {
        const dateMatch = ariaLabel.match(/(?:Choose\s+)?\w+,\s+(\w+)\s+(\d+),?\s+(\d{4})/i);
        if (dateMatch) {
          const [, monthName, day, year] = dateMatch;
          try {
            const tempDate = new Date(`${monthName} 1, ${year}`);
            if (!isNaN(tempDate.getTime())) {
              const monthIndex = tempDate.getMonth();
              return new Date(parseInt(year), monthIndex, parseInt(day));
            }
          } catch (e) {
            // Ignore
          }
        }
      }

      // Try name attribute (ISO date string)
      if (nameAttr && nameAttr.startsWith('day-')) {
        const isoDateStr = nameAttr.replace('day-', '');
        const parsed = new Date(isoDateStr);
        if (!isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      // Try data-date
      if (dataDate) {
        const parsed = new Date(dataDate);
        if (!isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      return null;
    };

    // Helper to find day button from touch target
    const findDayButton = (target: EventTarget | null): HTMLElement | null => {
      if (!target) return null;
      let element = target as HTMLElement;

      // Walk up the DOM tree to find .rdp-day button
      while (element && element !== calendarElement) {
        if (element.classList.contains('rdp-day') && element.tagName === 'BUTTON') {
          return element;
        }
        element = element.parentElement as HTMLElement;
      }

      return null;
    };

    let touchStartElement: HTMLElement | null = null;
    let touchStartDate: Date | null = null;
    let currentDragDate: Date | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      const button = findDayButton(e.target);
      if (!button || button.classList.contains('day-disabled') || button.hasAttribute('disabled')) {
        return;
      }

      const date = getDateFromElement(button);
      if (!date) return;

      touchStartElement = button;
      touchStartDate = date;
      currentDragDate = date;
      setIsDragging(true);
      setDragStartDate(date);
      setDragCurrentDate(date);
      setHoveredDate(undefined); // Clear hover during drag

      // Prevent default to avoid scrolling
      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStartDate) return;

      const touch = e.touches[0];
      if (!touch) return;

      // Find element under touch point
      const elementUnderTouch = document.elementFromPoint(touch.clientX, touch.clientY);
      const button = findDayButton(elementUnderTouch);

      if (button) {
        const date = getDateFromElement(button);
        if (date) {
          currentDragDate = date;
          setDragCurrentDate(date);
        }
      }

      // Prevent scrolling during drag
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStartDate) {
        setIsDragging(false);
        setDragStartDate(null);
        setDragCurrentDate(null);
        touchStartDate = null;
        currentDragDate = null;
        return;
      }

      const touch = e.changedTouches[0];
      if (!touch) {
        setIsDragging(false);
        setDragStartDate(null);
        setDragCurrentDate(null);
        return;
      }

      // Find element under touch point
      const elementUnderTouch = document.elementFromPoint(touch.clientX, touch.clientY);
      const button = findDayButton(elementUnderTouch);

      // Use currentDragDate from closure (most up-to-date) or fallback to touchStartDate
      let endDate = currentDragDate || touchStartDate;

      if (button) {
        const date = getDateFromElement(button);
        if (date) {
          endDate = date;
        }
      }

      if (touchStartDate && endDate) {
        const start = startOfDay(touchStartDate);
        const end = startOfDay(endDate);

        // Determine range order (earlier date is start, later is end)
        const finalRange: { from: Date; to: Date } = start <= end
          ? { from: start, to: end }
          : { from: end, to: start };

        // Apply the range selection
        props.onSelect?.(finalRange);

        // Validate if needed
        if (minimumLength > 0 || maximumLength) {
          if (!isRangeLengthValid(
            { startDate: finalRange.from, endDate: finalRange.to },
            { minimumLength, maximumLength: maximumLength || undefined }
          )) {
            const rangeLength = differenceInDays(finalRange.to, finalRange.from);
            const message = rangeLength < minimumLength
              ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
              : maximumLength
                ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
                : 'Invalid date range';

            toast.error("Invalid Date Range", {
              description: message,
            });

            // Reset to just the first date
            if (props.onSelect) {
              (props as any).onSelect({ from: finalRange.from, to: undefined });
            }
            onFocusChange?.(END_DATE);
          } else {
            onFocusChange?.(null);
          }
        } else {
          onFocusChange?.(null);
        }
      }

      // Reset drag state
      setIsDragging(false);
      setDragStartDate(null);
      setDragCurrentDate(null);
      touchStartElement = null;
      touchStartDate = null;
    };

    // Attach touch event listeners
    calendarElement.addEventListener('touchstart', handleTouchStart as EventListener, { passive: false });
    calendarElement.addEventListener('touchmove', handleTouchMove as EventListener, { passive: false });
    calendarElement.addEventListener('touchend', handleTouchEnd as EventListener, { passive: true });
    calendarElement.addEventListener('touchcancel', handleTouchEnd as EventListener, { passive: true });

    return () => {
      calendarElement.removeEventListener('touchstart', handleTouchStart as EventListener);
      calendarElement.removeEventListener('touchmove', handleTouchMove as EventListener);
      calendarElement.removeEventListener('touchend', handleTouchEnd as EventListener);
      calendarElement.removeEventListener('touchcancel', handleTouchEnd as EventListener);
    };
  }, [isRangeMode, touchDragEnabled, isTouch, minimumLength, maximumLength, props, onFocusChange, setIsDragging, setDragStartDate, setDragCurrentDate, setHoveredDate]);

  // Helper functions for range detection with hover preview
  const isStartDate = (date: Date) => {
    if (!displayedStartDate) return false;
    // If start and end are the same, don't treat it as start (will be handled as same-date)
    if (displayedEndDate && isSameDay(displayedStartDate, displayedEndDate)) return false;
    return isSameDay(date, displayedStartDate) && displayedEndDate && isBefore(date, displayedEndDate);
  };

  const isMiddleDate = (date: Date) => {
    if (!displayedStartDate || !displayedEndDate) return false;
    // If start and end are the same, there's no middle
    if (isSameDay(displayedStartDate, displayedEndDate)) return false;
    return isAfter(date, displayedStartDate) && isBefore(date, displayedEndDate);
  };

  const isEndDate = (date: Date) => {
    if (!displayedEndDate) return false;
    // If start and end are the same, don't treat it as end (will be handled as same-date)
    if (displayedStartDate && isSameDay(displayedStartDate, displayedEndDate)) return false;
    return isSameDay(date, displayedEndDate) && displayedStartDate && isAfter(date, displayedStartDate);
  };

  // Detect when start and end are the same date (single day range)
  const isSameDateRange = (date: Date) => {
    if (!displayedStartDate || !displayedEndDate) return false;
    return isSameDay(displayedStartDate, displayedEndDate) && isSameDay(date, displayedStartDate);
  };

  // Hover preview helpers - show preview when hovering but not yet selected
  // Preview shows when displayedStartDate/displayedEndDate exist (from hover/drag)
  // but the date is not actually in the selected range
  const isPreviewStartDate = (date: Date) => {
    if (!displayedStartDate || !displayedEndDate) {
      return false;
    }
    // Use same logic as isStartDate - check if this is the displayed start and before end
    // If start and end are the same, don't treat it as start (will be handled as same-date)
    if (isSameDay(displayedStartDate, displayedEndDate)) return false;
    const isStart = isSameDay(date, displayedStartDate) && isBefore(date, displayedEndDate);

    // Only hide preview if BOTH from and to are selected (complete range)
    // If only from is selected, we still want to show preview styling
    if (selectedRange?.from && selectedRange?.to && isSameDay(date, selectedRange.from)) {
      return false;
    }

    // Show preview if this is the start date in the preview range
    // This works even if the date is selected (when only start is selected, we still show preview)
    if (isStart) {
      return true;
    }
    return false;
  };

  const isPreviewMiddleDate = (date: Date) => {
    if (!displayedStartDate || !displayedEndDate) {
      return false;
    }
    // Show preview if this is between displayed start and end but not actually selected
    if (isAfter(date, displayedStartDate) && isBefore(date, displayedEndDate)) {
      // Don't show preview if this date is actually in the selected range
      if (selectedRange?.from && selectedRange?.to) {
        if (isAfter(date, selectedRange.from) && isBefore(date, selectedRange.to)) {
          return false;
        }
      }
      // Show preview if we're hovering/dragging and this would be in the middle
      return true;
    }
    return false;
  };

  const isPreviewEndDate = (date: Date) => {
    if (!displayedEndDate || !displayedStartDate) {
      return false;
    }
    // Use same logic as isEndDate - check if this is the displayed end and after start
    // If start and end are the same, don't treat it as end (will be handled as same-date)
    if (isSameDay(displayedStartDate, displayedEndDate)) return false;
    const isEnd = isSameDay(date, displayedEndDate) && displayedStartDate && isAfter(date, displayedStartDate);

    // Only hide preview if BOTH from and to are selected (complete range)
    // If only to is selected, we still want to show preview styling
    if (selectedRange?.from && selectedRange?.to && isSameDay(date, selectedRange.to)) {
      return false;
    }

    // Show preview if this is the end date in the preview range
    // This works even if the date is selected (when only end is selected, we still show preview)
    if (isEnd) {
      return true;
    }
    return false;
  };

  // Modifier to detect 1st of month for month label
  const firstOfMonthModifier = (date: Date) => getDate(date) === 1;

  // Range length validation in disabled modifier
  const rangeLengthDisabledModifier = (date: Date): boolean => {
    if (!isRangeMode) return false;

    // When selecting start date, disable dates that would create invalid range with existing end date
    if (focus === START_DATE && selectedRange?.to) {
      const rangeLength = differenceInDays(startOfDay(selectedRange.to), startOfDay(date)) + 1;
      if (rangeLength < minimumLength || (maximumLength && rangeLength > maximumLength)) {
        return true;
      }
    }

    // When selecting end date, disable dates that would create invalid range with existing start date
    if (focus === END_DATE && selectedRange?.from) {
      const rangeLength = differenceInDays(startOfDay(date), startOfDay(selectedRange.from)) + 1;
      if (rangeLength < minimumLength || (maximumLength && rangeLength > maximumLength)) {
        return true;
      }
    }

    // When no focus (default behavior), disable dates that would create invalid range
    // BUT: Allow selecting dates before start date (to change start date) or after end date (to change end date)
    if (!focus) {
      if (selectedRange?.from && !selectedRange?.to) {
        // We have start date, checking if this date would be valid as end date
        // Allow dates before start date (user can click to change start date)
        // Only disable if it's after start date but would create invalid range
        if (isAfter(date, selectedRange.from) || isSameDay(date, selectedRange.from)) {
          const rangeLength = differenceInDays(startOfDay(date), startOfDay(selectedRange.from)) + 1;
          if (rangeLength < minimumLength || (maximumLength && rangeLength > maximumLength)) {
            return true;
          }
        }
        // Dates before start date are allowed (user can change start date)
      } else if (selectedRange?.to && !selectedRange?.from) {
        // We have end date, checking if this date would be valid as start date
        // Allow dates after end date (user can click to change end date)
        // Only disable if it's before end date but would create invalid range
        if (isBefore(date, selectedRange.to) || isSameDay(date, selectedRange.to)) {
          const rangeLength = differenceInDays(startOfDay(selectedRange.to), startOfDay(date)) + 1;
          if (rangeLength < minimumLength || (maximumLength && rangeLength > maximumLength)) {
            return true;
          }
        }
        // Dates after end date are allowed (user can change end date)
      }
    }

    return false;
  };

  // Base modifiers
  const baseModifiers: Record<string, (date: Date) => boolean> = {
    'first-of-month': firstOfMonthModifier,
    ...(isRangeMode ? {
      // Only show -only classes when NOT in multi-day range (prevents UI break)
      'range-start-only': !isMultiDayRange && isSelectingStart && selectedRange?.from ? (date: Date) => isSameDay(date, selectedRange.from!) : () => false,
      'range-end-only': !isMultiDayRange && isSelectingEnd && selectedRange?.to ? (date: Date) => isSameDay(date, selectedRange.to!) : () => false,
      // Same date range modifier (when start === end)
      'range-same-date': isSameDateRange,
      // Hover preview modifiers - show preview range when hovering
      'range-preview-start': isPreviewStartDate,
      'range-preview-middle': isPreviewMiddleDate,
      'range-preview-end': isPreviewEndDate,
      // Use hover preview for selected dates (includes drag preview)
      selected: (date: Date) => {
        return isStartDate(date) || isMiddleDate(date) || isEndDate(date) || isSameDateRange(date) ||
          (selectedRange?.from && isSameDay(date, selectedRange.from)) ||
          (selectedRange?.to && isSameDay(date, selectedRange.to));
      },
      selectedStart: isStartDate,
      selectedMiddle: isMiddleDate,
      selectedEnd: isEndDate,
      disabled: rangeLengthDisabledModifier,
    } : {}),
  };

  // Merge with custom modifiers
  const modifiers = mergeModifiers(baseModifiers, props.modifiers);

  const modifiersClassNames = {
    ...props.modifiersClassNames,
    ...(isRangeMode ? {
      'range-start-only': "day-range-start-only",
      'range-end-only': "day-range-end-only",
      'range-same-date': "day-range-same-date",
      'range-preview-start': "day-range-preview-start",
      'range-preview-middle': "day-range-preview-middle",
      'range-preview-end': "day-range-preview-end",
    } : {}),
  };

  // Use class name for first-of-month, then we'll add data attribute via CSS/JS
  const modifiersClassNamesWithMonth = {
    ...modifiersClassNames,
    'first-of-month': "first-of-month",
  };

  return (
    <>
      <style>{calendarStyles}</style>
    <div ref={calendarRef}>
    <DayPicker
      showOutsideDays={showOutsideDays}
      month={internalMonth}
      onMonthChange={handleMonthChange}
      className={cn("p-2 w-fit max-w-full", className)}
      modifiers={modifiers}
      modifiersClassNames={modifiersClassNamesWithMonth}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-3 sm:space-x-3 sm:space-y-0 w-fit",
        month: "space-y-2 w-fit",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "hidden", // Hide default caption label
        nav: "hidden", // Hide default nav buttons (we use custom caption)
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 hover:bg-accent transition-all",
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-1",
        cell: "h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
        day: "rdp-day",
        day_range_start: "day-range-start",
        day_range_end: "day-range-end",
        day_selected: "",
        day_today: "day-today",
        day_outside: "day-outside",
        day_disabled: "day-disabled",
        day_range_middle: "day-range-middle",
        day_hidden: "invisible",
        ...classNames,
      }}
      locale={locale}
      onDayMouseEnter={(date) => {
        if (isRangeMode) {
          setHoveredDate(date);
        }
        props.onDayMouseEnter?.(date);
      }}
      onDayMouseLeave={(date) => {
        if (isRangeMode) {
          setHoveredDate(undefined);
        }
        props.onDayMouseLeave?.(date);
      }}
      onSelect={(selected) => {
        if (isRangeMode && selected && typeof selected === 'object' && 'from' in selected) {
          const range = selected as { from?: Date; to?: Date };

          // Handle focus management
          if (focus === START_DATE) {
            if (range.from) {
              // Preserve time from existing end date if available
              const newStartDate = selectedRange?.to ? setTime(range.from, selectedRange.to) : range.from;

              // Check if new start date invalidates end date
              if (selectedRange?.to && !isRangeLengthValid(
                { startDate: newStartDate, endDate: selectedRange.to },
                { minimumLength, maximumLength }
              )) {
                // Clear end date if invalid and show feedback
                const rangeLength = differenceInDays(startOfDay(selectedRange.to), startOfDay(newStartDate));
                const message = rangeLength < minimumLength
                  ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
                  : maximumLength
                    ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
                    : 'Invalid date range';

                toast.error("Invalid Date Range", {
                  description: message,
                });

                props.onSelect?.({ from: newStartDate, to: undefined });
                onFocusChange?.(END_DATE);
              } else {
                props.onSelect?.(range);
                onFocusChange?.(END_DATE);
              }
            }
          } else if (focus === END_DATE) {
            if (range.to) {
              // Preserve time from existing start date if available
              const newEndDate = selectedRange?.from ? setTime(range.to, selectedRange.from) : range.to;

              // Check if new end date invalidates start date
              if (selectedRange?.from && !isRangeLengthValid(
                { startDate: selectedRange.from, endDate: newEndDate },
                { minimumLength, maximumLength }
              )) {
                // Clear start date if invalid and show feedback
                const rangeLength = differenceInDays(startOfDay(newEndDate), startOfDay(selectedRange.from));
                const message = rangeLength < minimumLength
                  ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
                  : maximumLength
                    ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
                    : 'Invalid date range';

                toast.error("Invalid Date Range", {
                  description: message,
                });

                props.onSelect?.({ from: undefined, to: newEndDate });
                onFocusChange?.(START_DATE);
              } else {
                props.onSelect?.({ ...range, to: newEndDate });
                // Complete range selection
                if (range.from && range.to) {
                  onFocusChange?.(null);
                } else {
                  onFocusChange?.(START_DATE);
                }
              }
            }
          } else {
            // No focus - default behavior
            // Check validation when both dates are selected
            if (range.from && range.to) {
              if (!isRangeLengthValid(
                { startDate: range.from, endDate: range.to },
                { minimumLength, maximumLength }
              )) {
                const rangeLength = differenceInDays(startOfDay(range.to), startOfDay(range.from));
                const message = rangeLength < minimumLength
                  ? `Range must be at least ${minimumLength} day${minimumLength !== 1 ? 's' : ''}`
                  : maximumLength
                    ? `Range must be at most ${maximumLength} day${maximumLength !== 1 ? 's' : ''}`
                    : 'Invalid date range';

                toast.error("Invalid Date Range", {
                  description: message,
                });

                // Reset to just the first date
                props.onSelect?.({ from: range.from, to: undefined });
                onFocusChange?.(END_DATE);
                return;
              }
            }

            props.onSelect?.(selected);
            if (range.from && !range.to) {
              onFocusChange?.(END_DATE);
            } else if (range.from && range.to) {
              onFocusChange?.(null);
            }
          }
        } else {
          props.onSelect?.(selected);
        }
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
        Caption: (captionProps) => <CustomCaption {...captionProps} onMonthChange={handleMonthChange} locale={locale} />,
      }}
      {...props}
    />
    </div>
    </>
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
