# ScrollArea

## Description

A scrollable area component with custom scrollbar styling. Supports vertical, horizontal, or both orientations.

## Visual Design

- Custom scrollbar styling
- Thin scrollbars
- Hover effects
- Auto-hide when not needed

## Use Cases

- Long content areas
- Sidebars
- Code blocks
- Scrollable lists

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| orientation | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Scroll orientation |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Scrollable content |

### Exported Components

- `ScrollArea` - Scrollable container

## Examples

### Basic ScrollArea

```typescript
import { ScrollArea } from '@ctesibius/meccs-ui';

<ScrollArea className="h-72">
  <div>Long content...</div>
</ScrollArea>
```

### Horizontal

```typescript
<ScrollArea orientation="horizontal">
  <div className="flex gap-4">
    {items.map(item => <div key={item.id}>...</div>)}
  </div>
</ScrollArea>
```

## Accessibility

- Native scroll behavior
- Keyboard navigation
- Screen reader support

## Related Components

- **Sheet** - Often uses ScrollArea
- **Dialog** - For scrollable content

## Implementation Details

- ResizeObserver for scrollbar visibility
- Custom scrollbar styling
- Orientation handling

