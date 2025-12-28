# ToggleGroup

## Description

A container component for managing multiple toggle buttons with single or multiple selection. Supports sliding indicator animation for single selection mode.

## Visual Design

- **Types**: `single`, `multiple`
- **Variants**: Inherits from Toggle component (`default`, `outline`)
- **Sizes**: Inherits from Toggle component (`sm`, `default`, `lg`)
- Sliding indicator for single selection (optional)
- Connected appearance with rounded corners on first/last items

## Use Cases

- Toolbar button groups
- Alignment controls
- Formatting options
- Filter groups
- View mode switchers

## API

### Props

#### ToggleGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | `"single" \| "multiple"` | `"single"` | Selection mode |
| value | `string \| string[]` | - | Controlled selected value(s) |
| defaultValue | `string \| string[]` | - | Uncontrolled default value(s) |
| onValueChange | `(value: string \| string[] \| undefined) => void` | - | Callback when value changes |
| disabled | `boolean` | - | Disable all items |
| variant | `"default" \| "outline"` | - | Visual variant (inherited by items) |
| size | `"sm" \| "default" \| "lg"` | - | Size (inherited by items) |
| showIndicator | `boolean` | `false` | Show sliding indicator (single mode only) |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | ToggleGroupItem components |

#### ToggleGroupItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Item value |
| variant | `"default" \| "outline"` | - | Override group variant |
| size | `"sm" \| "default" \| "lg"` | - | Override group size |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Icon or text content |
| ...props | `ButtonHTMLAttributes` | - | Standard button attributes |

### Exported Components

- `ToggleGroup` - Container component
- `ToggleGroupItem` - Individual toggle item

## Examples

### Single Selection

```typescript
import { ToggleGroup, ToggleGroupItem } from '@ctesibius/meccs-ui';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

<ToggleGroup type="single" defaultValue="center">
  <ToggleGroupItem value="left">
    <AlignLeft className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="center">
    <AlignCenter className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="right">
    <AlignRight className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>
```

### Multiple Selection

```typescript
<ToggleGroup type="multiple" defaultValue={["bold", "italic"]}>
  <ToggleGroupItem value="bold">
    <Bold className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic">
    <Italic className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="underline">
    <Underline className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>
```

### With Sliding Indicator

```typescript
<ToggleGroup type="single" showIndicator defaultValue="center">
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
</ToggleGroup>
```

### With Text

```typescript
<ToggleGroup type="single">
  <ToggleGroupItem value="small">Small</ToggleGroupItem>
  <ToggleGroupItem value="medium">Medium</ToggleGroupItem>
  <ToggleGroupItem value="large">Large</ToggleGroupItem>
</ToggleGroup>
```

### Controlled

```typescript
const [value, setValue] = useState("option1");

<ToggleGroup type="single" value={value} onValueChange={setValue}>
  <ToggleGroupItem value="option1">Option 1</ToggleGroupItem>
  <ToggleGroupItem value="option2">Option 2</ToggleGroupItem>
</ToggleGroup>
```

## Accessibility

- Uses semantic `<button>` elements
- `role="group"` on container
- `aria-pressed` on items
- `data-state` attributes ("on" or "off")
- Keyboard navigation: Arrow keys to navigate, Space to toggle
- Focus management with z-index

## Related Components

- **Toggle** - Standalone toggle button
- **Switch** - iOS-style toggle switch
- **RadioGroup** - For single selection with different UI

## Implementation Details

- **State Management**: Supports controlled and uncontrolled modes
- **Context API**: Uses React Context for state sharing
- **Sliding Indicator**: Uses ResizeObserver and MutationObserver for position updates
- **Shared Styling**: Uses toggleVariants from Toggle component
- **Connected Appearance**: First/last items have rounded corners, middle items are square

