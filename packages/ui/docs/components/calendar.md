# Calendar

## Description

A calendar component built on react-day-picker. Includes month/year selectors and date selection.

## Visual Design

- Month view calendar
- Date selection
- Month/year dropdowns
- Navigation arrows
- Today highlighting

## Use Cases

- Date selection
- Date pickers
- Calendar views
- Event calendars

## API

### Props

Extends `DayPicker` props from react-day-picker.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| mode | `"single" \| "multiple" \| "range"` | - | Selection mode |
| selected | `Date \| Date[]` | - | Selected date(s) |
| onSelect | `(date) => void` | - | Selection callback |

### Exported Components

- `Calendar` - Calendar component

## Examples

### Basic Calendar

```typescript
import { Calendar } from '@ctesibius/meccs-ui';

<Calendar mode="single" selected={date} onSelect={setDate} />
```

### Range Selection

```typescript
<Calendar mode="range" selected={dateRange} onSelect={setDateRange} />
```

## Accessibility

- Keyboard navigation
- ARIA attributes
- Screen reader support

## Related Components

- **DatePicker** - Uses Calendar
- **DateRangePicker** - Uses Calendar for ranges

## Implementation Details

- Built on react-day-picker
- Custom caption with selectors
- Month/year navigation

