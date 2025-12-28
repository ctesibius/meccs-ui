# DateRangePicker

## Description

A date range picker component for selecting start and end dates. Combines two DatePickers with range validation.

## Visual Design

- Two date inputs
- Calendar with range selection
- Range validation
- Connected inputs

## Use Cases

- Date range selection
- Filter ranges
- Booking dates
- Report date ranges

## API

### Props

Similar to DatePicker but for ranges.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| startLabel | `string` | - | Start date label |
| endLabel | `string` | - | End date label |
| value | `{ start: Date, end: Date }` | - | Controlled range |
| onChange | `(range) => void` | - | Range change callback |

### Exported Components

- `DateRangePicker` - Date range picker component

## Examples

### Basic DateRangePicker

```typescript
import { DateRangePicker } from '@ctesibius/meccs-ui';

<DateRangePicker 
  startLabel="Start Date"
  endLabel="End Date"
  onChange={setRange}
/>
```

## Accessibility

- Proper labels
- Keyboard navigation
- Range validation feedback

## Related Components

- **DatePicker** - Single date picker
- **Calendar** - Base calendar

## Implementation Details

- Range validation
- Two calendar integration
- Date formatting

