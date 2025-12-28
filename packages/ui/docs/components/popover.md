# Popover

## Description

A floating popover component that appears relative to a trigger element. Used for dropdowns, tooltips, and floating content. Supports positioning and click-outside handling.

## Visual Design

- Floating content relative to trigger
- Position-aware (top, bottom, left, right)
- Backdrop (optional)
- Smooth animations

## Use Cases

- Dropdown menus
- Popover content
- Floating panels
- Contextual information
- Select dropdowns (base component)

## API

### Props

#### Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### PopoverTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |

#### PopoverContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Position relative to trigger |
| align | `"start" \| "center" \| "end"` | `"center"` | Alignment |
| sideOffset | `number` | `4` | Distance from trigger |

### Exported Components

- `Popover` - Root container
- `PopoverTrigger` - Trigger element
- `PopoverContent` - Floating content
- `PopoverPortal` - Portal wrapper

## Examples

### Basic Popover

```typescript
import { Popover, PopoverTrigger, PopoverContent } from '@ctesibius/meccs-ui';

<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>
    Popover content here
  </PopoverContent>
</Popover>
```

### With Positioning

```typescript
<PopoverContent side="top" align="end" sideOffset={8}>
  Content
</PopoverContent>
```

## Accessibility

- Keyboard navigation
- Focus management
- Click outside to close
- ARIA attributes

## Related Components

- **Tooltip** - For hover tooltips
- **Select** - Uses Popover as base
- **DropdownMenu** - Uses Popover pattern

## Implementation Details

- Position calculation via usePosition hook
- Click outside handling
- Portal rendering
- Trigger ref tracking

