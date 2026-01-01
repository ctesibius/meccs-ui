# Calendar

## Description

A highly customizable calendar component built on `react-day-picker` that provides single date, multiple date, and date range selection with advanced features like range validation, touch drag support, focus management, and intelligent month labeling.

## Design Philosophy

The Calendar component follows a **three-layer design system** approach:

1. **Visual Clarity**: Uses distinct visual states (hollow circle for hover, filled circle for selection) to provide immediate feedback
2. **Seamless Range Selection**: Implements continuous fill styling for date ranges with rounded start/end and square middle dates
3. **Progressive Enhancement**: Works on both desktop (mouse) and mobile (touch) devices with appropriate interactions
4. **Accessibility First**: Built-in keyboard navigation, ARIA attributes, and screen reader support
5. **Design Token Integration**: Fully integrated with the design system's OKLCH color space and CSS variables

### Visual Design Principles

- **Single Date Selection**: Full circle with primary color fill
- **Range Selection**: 
  - Start date: Left-rounded, right-square (when range is complete)
  - End date: Right-rounded, left-square (when range is complete)
  - Middle dates: Fully square for seamless continuous fill
  - Same date range: Full circle (when start === end)
- **Hover States**: 
  - Unselected dates: Hollow circle with 50% opacity border and subtle glow
  - Selected dates: Secondary color border with button-like depth effect
- **Month Labels**: Small uppercase labels (e.g., "DEC", "JAN") appear on the 1st of each month for multi-month views

## Features

### Core Features

- **Multiple Selection Modes**: Single date, multiple dates, or date range
- **Range Validation**: Enforce minimum and maximum range lengths
- **Focus Management**: Control which end of a range is being selected (start or end)
- **Touch Drag Support**: Drag to select date ranges on touch devices
- **Hover Preview**: Visual preview of range selection before confirmation
- **Month Labels**: Automatic month labels on the 1st of each month in multi-panel views
- **Multi-Panel Support**: Display multiple months side-by-side
- **Locale Support**: Full internationalization via `date-fns` locales
- **Custom Caption**: Month and year dropdown selectors for quick navigation

### Advanced Features

- **Backward Selection**: Select end date first, then start date
- **Range Length Validation**: Real-time validation with toast notifications
- **Disabled Date Handling**: Visual and functional disabled states
- **Outside Month Dates**: Muted display for dates from adjacent months
- **Today Highlighting**: Bold font weight for current date

## Installation

```bash
npm install @ctesibius/meccs-ui
```

## Import

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
```

## API

### Props

The Calendar component extends all props from `react-day-picker`'s `DayPicker` component, with additional custom props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `mode` | `"single" \| "multiple" \| "range"` | `"single"` | Selection mode |
| `selected` | `Date \| Date[] \| { from?: Date; to?: Date }` | - | Selected date(s) or range |
| `onSelect` | `(selected: Date \| Date[] \| { from?: Date; to?: Date } \| undefined) => void` | - | Selection callback |
| `minimumLength` | `number` | `0` | Minimum number of days in a range (range mode only) |
| `maximumLength` | `number` | - | Maximum number of days in a range (range mode only) |
| `focus` | `"start" \| "end" \| null` | - | Which end of the range is being selected |
| `onFocusChange` | `(focus: "start" \| "end" \| null) => void` | - | Focus change callback |
| `touchDragEnabled` | `boolean` | `false` | Enable touch drag for range selection on mobile |
| `locale` | `Locale` (from `date-fns`) | - | Locale for date formatting and month names |
| `numberOfMonths` | `number` | `1` | Number of months to display side-by-side |
| `showOutsideDays` | `boolean` | `true` | Show dates from previous/next month |
| `disabled` | `(date: Date) => boolean` | - | Function to determine if a date is disabled |
| `month` | `Date` | - | Currently displayed month |
| `onMonthChange` | `(month: Date) => void` | - | Month change callback |

### Exported Constants

```typescript
import { START_DATE, END_DATE, type FocusType } from '@ctesibius/meccs-ui';

// Constants for focus management
START_DATE // "start"
END_DATE   // "end"
```

## Examples

### Basic Single Date Selection

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function MyComponent() {
  const [date, setDate] = useState<Date>();

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
    />
  );
}
```

### Date Range Selection

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
import { useState } from 'react';

type DateRange = { from?: Date; to?: Date };

function MyComponent() {
  const [range, setRange] = useState<DateRange>();

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
    />
  );
}
```

### Range with Validation

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
import { useState } from 'react';
import { SonnerToaster } from '@ctesibius/meccs-ui';

function MyComponent() {
  const [range, setRange] = useState<DateRange>();

  return (
    <>
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        minimumLength={3}  // Minimum 3 days
        maximumLength={14} // Maximum 14 days
      />
      <SonnerToaster /> {/* Required for validation toast notifications */}
    </>
  );
}
```

### Range with Focus Management

```typescript
import { Calendar, START_DATE, END_DATE } from '@ctesibius/meccs-ui';
import { useState } from 'react';

function MyComponent() {
  const [range, setRange] = useState<DateRange>();
  const [focus, setFocus] = useState<"start" | "end" | null>(null);

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      focus={focus}
      onFocusChange={setFocus}
      minimumLength={3}
      maximumLength={14}
    />
  );
}
```

### Multi-Panel Calendar

```typescript
import { Calendar } from '@ctesibius/meccs-ui';

function MyComponent() {
  return (
    <Calendar
      mode="range"
      numberOfMonths={2} // Display 2 months side-by-side
      selected={range}
      onSelect={setRange}
    />
  );
}
```

### Touch Drag Support

```typescript
import { Calendar } from '@ctesibius/meccs-ui';

function MyComponent() {
  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      touchDragEnabled={true} // Enable drag-to-select on touch devices
    />
  );
}
```

### Locale Support

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
import { es } from 'date-fns/locale';

function MyComponent() {
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      locale={es} // Spanish locale
    />
  );
}
```

### Disabled Dates

```typescript
import { Calendar } from '@ctesibius/meccs-ui';
import { isPast, isWeekend } from 'date-fns';

function MyComponent() {
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      disabled={(date) => isPast(date) || isWeekend(date)}
    />
  );
}
```

## Implementation Details

### Architecture

The Calendar component is built on top of `react-day-picker`, a robust and accessible date picker library. It extends the base functionality with:

1. **Custom Styling System**: All calendar-specific styles are scoped within the component using inline `<style>` tags, keeping the global stylesheet clean
2. **OKLCH Color Integration**: Uses design system CSS variables that support both light and dark modes
3. **Pseudo-element Styling**: Uses `::before` and `::after` pseudo-elements for hover and selection states, ensuring text remains visible
4. **Dynamic Month Labels**: Automatically inserts month labels on the 1st of each month via DOM manipulation after render

### Range Selection Logic

The component implements sophisticated range selection with the following behaviors:

- **Forward Selection**: Click start date, then end date
- **Backward Selection**: Click end date first, then start date (automatically reorders)
- **Same Date Range**: When start and end are the same, displays as a full circle (single date style)
- **Incomplete Range**: First selection shows as full circle until second date is selected
- **Hover Preview**: Shows preview of range with 50% opacity before selection is confirmed

### Range Validation

Range validation occurs in two places:

1. **Visual Disabling**: Dates that would create invalid ranges are visually disabled
2. **Selection Validation**: When a range is completed, validation runs and shows a toast notification if invalid
3. **Auto-correction**: Invalid ranges are automatically cleared, keeping only the start date

### Focus Management

Focus management allows users to explicitly control which end of a range they're selecting:

- **`focus="start"`**: User is selecting the start date
- **`focus="end"`**: User is selecting the end date
- **`focus=null`**: Default behavior (auto-detect based on current selection)

This is particularly useful for complex UIs where you want to show separate input fields for start and end dates.

### Touch Drag Implementation

When `touchDragEnabled={true}`, the component:

1. Detects touch devices using `useDetectTouch` hook
2. Listens for `touchstart`, `touchmove`, and `touchend` events
3. Calculates the range between the initial touch point and current position
4. Immediately transitions to range fill UI when 2+ days are detected
5. Updates the selection on `touchend`

### Month Label System

Month labels are dynamically inserted via a `useEffect` hook that:

1. Finds all `.rdp-day.first-of-month` buttons after render
2. Parses the date from button attributes (`aria-label`, `name`, `data-date`)
3. Determines the correct month for each panel in multi-panel views
4. Inserts a `<span>` element with the month abbreviation (e.g., "DEC", "JAN")
5. Handles both single-panel and multi-panel calendars correctly

The system uses panel indicator classes (`rdp-caption_start`, `rdp-caption_end`) to determine which month each panel represents in multi-panel views.

### CSS Architecture

All calendar-specific styles are contained within the component using an inline `<style>` tag. This approach:

- Keeps the global stylesheet (`index.css`) focused on design tokens
- Makes the component self-contained and easier to maintain
- Reduces bundle size by avoiding global CSS for component-specific styles

Styles use:
- **CSS Variables**: All colors reference design system variables (`--primary`, `--foreground`, etc.)
- **OKLCH Color Space**: Design tokens use OKLCH for better color consistency
- **Pseudo-elements**: `::before` for fills, `::after` for borders and hover effects
- **Z-index Layering**: Text (z-index: 1) above pseudo-elements (z-index: -1)

### Dependencies

- **react-day-picker**: Core calendar functionality
- **date-fns**: Date manipulation and formatting
- **sonner**: Toast notifications for validation feedback
- **lucide-react**: Icons (ChevronLeft, ChevronRight)

## Accessibility

The Calendar component is fully accessible:

- **Keyboard Navigation**: Arrow keys, Page Up/Down, Home/End for navigation
- **ARIA Attributes**: Proper `aria-label`, `aria-selected`, `aria-disabled` attributes
- **Screen Reader Support**: All dates are announced with full date information
- **Focus Management**: Visible focus indicators and logical tab order
- **Color Contrast**: Meets WCAG AA standards for text and interactive elements

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Related Components

- **DatePicker** - Full date picker with input field and popover
- **DateRangePicker** - Range picker with separate input fields (deprecated - use DatePicker with `enableRange`)

## Migration from react-day-picker

If you're migrating from `react-day-picker` directly, the Calendar component provides:

- Enhanced styling with design system integration
- Range validation and focus management
- Touch drag support
- Month labels for multi-panel views
- Toast notifications for validation errors

Simply replace your `DayPicker` import with `Calendar` from `@ctesibius/meccs-ui` - the API is largely compatible.

## Performance Considerations

- Month label insertion uses a 100ms timeout to ensure DOM is ready after render
- Touch event listeners are only attached when `touchDragEnabled={true}`
- Styles are injected once per component instance
- No unnecessary re-renders - uses React state and effects efficiently

## Troubleshooting

### Month labels not showing

Ensure your calendar has `showOutsideDays={true}` (default) and that dates from adjacent months are visible. Month labels only appear on the 1st of each month.

### Range validation not working

Make sure you've included `<SonnerToaster />` in your app root. Validation uses toast notifications which require the toaster component to be mounted.

### Touch drag not working

Verify that `touchDragEnabled={true}` is set. The component automatically detects touch devices, but drag functionality must be explicitly enabled.

### Styling conflicts

All calendar styles are scoped to `.rdp-*` classes. If you have global styles affecting these classes, they may conflict. Use more specific selectors or adjust the specificity of your custom styles.
