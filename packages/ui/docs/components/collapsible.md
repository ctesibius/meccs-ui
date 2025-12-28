# Collapsible

## Description

A simple collapsible component for showing/hiding content. Includes an animated icon that transforms from hamburger to X.

## Visual Design

- Animated burger-to-X icon
- Smooth slide animations
- Simple show/hide behavior

## Use Cases

- Mobile menus
- Expandable sections
- Collapsible content
- Simple accordions

## API

### Props

#### Collapsible

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### CollapsibleTrigger

Button that toggles the collapsible.

#### CollapsibleContent

Collapsible content panel.

#### CollapsibleIcon

Animated icon component (burger to X).

### Exported Components

- `Collapsible` - Root container
- `CollapsibleTrigger` - Toggle button
- `CollapsibleContent` - Content panel
- `CollapsibleIcon` - Animated icon

## Examples

### Basic Collapsible

```typescript
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@ctesibius/meccs-ui';

<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Content</CollapsibleContent>
</Collapsible>
```

### With Icon

```typescript
<Collapsible>
  <CollapsibleTrigger>
    <CollapsibleIcon />
    Menu
  </CollapsibleTrigger>
  <CollapsibleContent>Menu items</CollapsibleContent>
</Collapsible>
```

## Accessibility

- `aria-expanded` attribute
- Keyboard navigation
- Screen reader support

## Related Components

- **Accordion** - For multiple collapsible items
- **Sheet** - For slide-out panels

## Implementation Details

- Context API for state
- Smooth animations
- Icon transformation

