# DatePicker

## Description

A date picker component that combines Input and Calendar in a Popover. Includes floating label and date formatting.

## Visual Design

- Input with calendar icon
- Popover calendar
- Floating label
- Date formatting
- Size variants

## Use Cases

- Form date inputs
- Date selection
- Birthdate pickers
- Event dates

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | `string` | - | **Required** - Input label |
| value | `Date` | - | Controlled selected date |
| defaultValue | `Date` | - | Uncontrolled default date |
| onChange | `(date: Date \| undefined) => void` | - | Date change callback |
| placeholder | `string` | - | Placeholder text |
| required | `boolean` | - | Required field |
| disabled | `boolean` | - | Disabled state |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| error | `boolean` | - | Error state |
| minDate | `Date` | - | Minimum selectable date |
| maxDate | `Date` | - | Maximum selectable date |
| dateFormat | `string` | `"MMM d, yyyy"` | Date format string |

### Exported Components

- `DatePicker` - Date picker component

## Examples

### Basic DatePicker

```typescript
import { DatePicker } from '@ctesibius/meccs-ui';

<DatePicker label="Date" onChange={setDate} />
```

### Controlled

```typescript
<DatePicker 
  label="Birthdate" 
  value={date} 
  onChange={setDate}
  minDate={new Date(1900, 0, 1)}
  maxDate={new Date()}
/>
```

## Accessibility

- Proper label association
- Keyboard navigation
- Calendar accessibility
- Screen reader support

## Related Components

- **Calendar** - Base calendar component
- **DateRangePicker** - For date ranges
- **Input** - Base input component

## Implementation Details

- Combines Input and Calendar
- Date formatting with date-fns
- Popover integration

