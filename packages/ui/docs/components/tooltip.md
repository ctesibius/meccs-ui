# Tooltip

## Description

A tooltip component that displays additional information on hover or focus. Includes delay duration and position-aware rendering.

## Visual Design

- Small floating box
- Position-aware (top, bottom, left, right)
- Delay before showing (default 700ms)
- Smooth animations
- Arrow indicator

## Use Cases

- Help text
- Additional information
- Button descriptions
- Icon explanations
- Form field hints

## API

### Props

#### Tooltip

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |
| delayDuration | `number` | `700` | Delay before showing (ms) |

#### TooltipTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |

#### TooltipContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Position relative to trigger |
| align | `"start" \| "center" \| "end"` | `"center"` | Alignment |

### Exported Components

- `Tooltip` - Root container
- `TooltipTrigger` - Trigger element
- `TooltipContent` - Tooltip content
- `TooltipPortal` - Portal wrapper

## Examples

### Basic Tooltip

```typescript
import { Tooltip, TooltipTrigger, TooltipContent } from '@ctesibius/meccs-ui';

<Tooltip>
  <TooltipTrigger>Hover me</TooltipTrigger>
  <TooltipContent>
    This is a tooltip
  </TooltipContent>
</Tooltip>
```

### With Delay

```typescript
<Tooltip delayDuration={1000}>
  <TooltipTrigger>Button</TooltipTrigger>
  <TooltipContent>Delayed tooltip</TooltipContent>
</Tooltip>
```

## Accessibility

- Keyboard accessible (focus)
- Screen reader support
- ARIA attributes
- Proper timing

## Related Components

- **Popover** - For clickable content
- **HoverCard** - For richer hover content

## Implementation Details

- Hover and focus triggers
- Position calculation
- Delay handling
- Force update for position tracking

