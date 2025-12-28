# AspectRatio

## Description

A component for maintaining a specific aspect ratio for its content. Useful for images, videos, and responsive containers.

## Visual Design

- Maintains aspect ratio via padding-bottom trick
- Responsive
- Customizable ratio

## Use Cases

- Image containers
- Video embeds
- Responsive media
- Card layouts

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| ratio | `number` | `16 / 9` | Aspect ratio (width/height) |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Content to maintain ratio |

### Exported Components

- `AspectRatio` - Aspect ratio container

## Examples

### Basic Aspect Ratio

```typescript
import { AspectRatio } from '@ctesibius/meccs-ui';

<AspectRatio ratio={16 / 9}>
  <img src="/image.jpg" alt="Image" />
</AspectRatio>
```

### Square

```typescript
<AspectRatio ratio={1}>
  <div>Square content</div>
</AspectRatio>
```

### Video

```typescript
<AspectRatio ratio={16 / 9}>
  <iframe src="..." />
</AspectRatio>
```

## Accessibility

- Maintains content accessibility
- Responsive design

## Related Components

- **Card** - Often contains aspect-ratio content
- **Image** - For responsive images

## Implementation Details

- Padding-bottom technique
- Absolute positioning for content
- Responsive by default

