# Select

## Description

A flexible select/dropdown component with support for single and multiple selection, search functionality, and both composable and declarative APIs. Built on top of Popover.

## Visual Design

- Dropdown trigger button
- Popover content container
- Search input (optional)
- Menu items with hover/selected states
- Badge display for multiple selection
- Chevron icon indicator

## Use Cases

- Form dropdowns
- Single selection
- Multiple selection
- Searchable option lists
- Filter dropdowns
- Settings selectors

## API

### Props

#### Select

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string \| string[]` | - | Controlled selected value(s) |
| defaultValue | `string \| string[]` | - | Uncontrolled default value(s) |
| onValueChange | `(value: string \| string[]) => void` | - | Callback when value changes |
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |
| disabled | `boolean` | `false` | Disable the select |
| searchable | `boolean` | `false` | Enable search functionality |
| multiple | `boolean` | `false` | Enable multiple selection |
| options | `SelectOption[]` | - | Array of options for declarative API |
| searchPlaceholder | `string` | `"Search..."` | Placeholder for search input |
| emptyText | `string` | `"No option found."` | Text when no search results |
| maxDisplay | `number` | `3` | Max badges to display (multiple mode) |
| className | `string` | - | Additional CSS classes |

#### SelectTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |
| disabled | `boolean` | - | Disable the trigger |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Trigger content (usually SelectValue) |

#### SelectValue

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| placeholder | `string` | - | Placeholder text |
| className | `string` | - | Additional CSS classes |

#### SelectContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| searchPlaceholder | `string` | - | Override search placeholder |
| emptyText | `string` | - | Override empty text |
| matchTriggerWidth | `boolean` | `true` | Match trigger width |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | SelectItem components |

#### SelectItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Option value |
| disabled | `boolean` | - | Disable this item |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Item content |

### SelectOption Interface

```typescript
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}
```

### Exported Components

- `Select` - Root container
- `SelectTrigger` - Trigger button
- `SelectValue` - Value display
- `SelectContent` - Dropdown content
- `SelectItem` - Individual option
- `SelectOption` - Type for declarative API

## Examples

### Basic Select (Composable API)

```typescript
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@ctesibius/meccs-ui';

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select an option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
    <SelectItem value="option3">Option 3</SelectItem>
  </SelectContent>
</Select>
```

### Declarative API

```typescript
<Select 
  options={[
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" }
  ]}
>
  <SelectTrigger>
    <SelectValue placeholder="Select..." />
  </SelectTrigger>
  <SelectContent />
</Select>
```

### Multiple Selection

```typescript
<Select multiple defaultValue={["option1", "option2"]}>
  <SelectTrigger>
    <SelectValue placeholder="Select multiple" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
    <SelectItem value="option3">Option 3</SelectItem>
  </SelectContent>
</Select>
```

### Searchable

```typescript
<Select searchable>
  <SelectTrigger>
    <SelectValue placeholder="Search..." />
  </SelectTrigger>
  <SelectContent searchPlaceholder="Search options...">
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="cherry">Cherry</SelectItem>
  </SelectContent>
</Select>
```

### Controlled

```typescript
const [value, setValue] = useState("option1");

<Select value={value} onValueChange={setValue}>
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

## Accessibility

- Uses semantic button for trigger
- Keyboard navigation: Arrow keys, Enter, Escape
- Search input is keyboard accessible
- Proper ARIA attributes
- Focus management
- Screen reader friendly

## Related Components

- **Popover** - Base component for dropdown
- **Command** - For command palette/search (see [Select vs Command](#select-vs-command))
- **Combobox** - For autocomplete selection

## Select vs Command

**Select** and **Command** both provide searchable option lists but serve different purposes:

- **Select**: Dropdown selection for forms (single/multiple selection, declarative or composable API)
- **Command**: Command palette for actions and navigation (keyboard-driven, dialog-based, action-oriented)

Use Select for form dropdowns. Use Command for command palettes and quick actions.

## Implementation Details

- **State Management**: Supports controlled and uncontrolled modes
- **Context API**: Uses React Context for state sharing
- **Search Filtering**: Client-side filtering of options
- **Multiple Selection**: Badge display with remove buttons
- **Width Matching**: Automatically matches trigger width
- **Base Component**: Built on Popover component

