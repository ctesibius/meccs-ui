# HoverCard

## Description

A card that appears on hover, similar to Tooltip but with richer content support. Useful for displaying detailed information or previews.

## Visual Design

- Floating card on hover
- Position-aware
- Delay before showing/hiding
- Smooth animations

## Use Cases

- User profile previews
- Rich content tooltips
- Information cards
- Preview content

## API

### Props

#### HoverCard

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |
| openDelay | `number` | `700` | Delay before showing (ms) |
| closeDelay | `number` | `300` | Delay before hiding (ms) |

#### HoverCardTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |

#### HoverCardContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Position relative to trigger |
| align | `"start" \| "center" \| "end"` | `"center"` | Alignment |

### Exported Components

- `HoverCard` - Root container
- `HoverCardTrigger` - Trigger element
- `HoverCardContent` - Card content

## Examples

### Basic HoverCard

```typescript
import { HoverCard, HoverCardTrigger, HoverCardContent } from '@ctesibius/meccs-ui';

<HoverCard>
  <HoverCardTrigger>@username</HoverCardTrigger>
  <HoverCardContent>
    <div>User profile preview</div>
  </HoverCardContent>
</HoverCard>
```

## Accessibility

- Keyboard accessible
- Screen reader support
- ARIA attributes

## Related Components

- **Tooltip** - For simple text tooltips
- **Popover** - For clickable content

## Implementation Details

- Hover-based triggers
- Delay handling for better UX
- Position calculation

