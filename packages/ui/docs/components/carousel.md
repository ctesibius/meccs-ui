# Carousel

## Description

A carousel component built on Embla Carousel. Supports horizontal and vertical orientations with navigation controls.

## Visual Design

- Smooth scrolling
- Navigation arrows
- Dot indicators (optional)
- Horizontal or vertical
- Touch/swipe support

## Use Cases

- Image galleries
- Product carousels
- Content sliders
- Testimonials
- Featured content

## API

### Props

#### Carousel

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| opts | `CarouselOptions` | - | Embla carousel options |
| plugins | `CarouselPlugin` | - | Embla plugins |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Carousel orientation |
| setApi | `(api: CarouselApi) => void` | - | Get carousel API |

#### CarouselContent

Container for carousel items.

#### CarouselItem

Individual carousel item.

#### CarouselPrevious

Previous navigation button.

#### CarouselNext

Next navigation button.

### Exported Components

- `Carousel` - Root container
- `CarouselContent` - Content container
- `CarouselItem` - Individual item
- `CarouselPrevious` - Previous button
- `CarouselNext` - Next button

## Examples

### Basic Carousel

```typescript
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@ctesibius/meccs-ui';

<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

## Accessibility

- Keyboard navigation (Arrow keys)
- ARIA attributes
- Screen reader support

## Related Components

- **Tabs** - For tabbed content
- **ScrollArea** - For scrollable content

## Implementation Details

- Built on Embla Carousel
- Touch/swipe support
- Smooth animations

