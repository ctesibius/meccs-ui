# Badge

## Description

A versatile badge component for displaying status, labels, tags, and notifications. Supports multiple variants, styles, shapes, icons, images, and removable badges.

## Visual Design

- **Variants**: `default`, `secondary`, `destructive`, `success`, `warning`, `info`, `accent`, `outline`
- **Styles**: `solid`, `outline`, `subtle`, `glow`
- **Shapes**: `default` (rounded-md), `pill` (rounded-full)
- **Features**:
  - Icon support (ReactNode or image URL)
  - Avatar/image support with Avatar component integration
  - Removable badges with close button
  - Gradient backgrounds for solid style
  - Ring effects for subtle/glow styles

## Use Cases

- Status indicators
- Tags and labels
- Notification badges
- Category tags
- User avatars with badges
- Removable filters/tags
- Count indicators

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "secondary" \| "destructive" \| "success" \| "warning" \| "info" \| "accent" \| "outline"` | `"default"` | Color variant |
| style | `"solid" \| "outline" \| "subtle" \| "glow"` | `"solid"` | Visual style |
| shape | `"default" \| "pill"` | `"default"` | Border radius shape |
| icon | `React.ReactNode \| string \| null` | - | Icon (SVG component or image URL) |
| image | `string \| React.ReactNode \| null` | - | Avatar/image (URL or component) |
| text | `React.ReactNode` | - | Text content (alternative to children) |
| onRemove | `() => void` | - | Callback for remove button (shows X button) |
| iconSize | `number` | `16` | Icon size in pixels |
| imageSize | `number` | `20` | Image/avatar size in pixels |
| disabled | `boolean` | - | Disabled state |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Badge content |

### Exported Components

- `Badge` - Main badge component
- `badgeVariants` - CVA function for custom badge styles

## Examples

### Basic Badge

```typescript
import { Badge } from '@ctesibius/meccs-ui';

<Badge>New</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="destructive">Error</Badge>
```

### Variants

```typescript
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="accent">Accent</Badge>
```

### Styles

```typescript
<Badge style="solid">Solid</Badge>
<Badge style="outline">Outline</Badge>
<Badge style="subtle">Subtle</Badge>
<Badge style="glow">Glow</Badge>
```

### Shapes

```typescript
<Badge shape="default">Rounded</Badge>
<Badge shape="pill">Pill</Badge>
```

### With Icon

```typescript
import { Badge } from '@ctesibius/meccs-ui';
import { Check } from 'lucide-react';

<Badge icon={<Check />}>Verified</Badge>
<Badge icon="https://example.com/icon.png">Custom Icon</Badge>
```

### With Avatar

```typescript
<Badge image="https://example.com/avatar.jpg">User</Badge>
<Badge image={<AvatarImage src="..." />}>Custom Avatar</Badge>
```

### Removable

```typescript
<Badge onRemove={() => console.log('removed')}>
  Removable Tag
</Badge>
```

### Combined

```typescript
<Badge 
  variant="success" 
  style="glow" 
  shape="pill"
  icon={<Check />}
  onRemove={() => handleRemove()}
>
  Complete
</Badge>
```

## Accessibility

- Uses semantic `<div>` element
- Remove button has `aria-label="Remove"`
- Icons/images marked with `aria-hidden="true"`
- Focus states on remove button
- Keyboard accessible remove action

## Related Components

- **Avatar** - Used internally for image badges
- **Button** - For interactive badges
- **Chip** - Similar component for selections

## Implementation Details

- **Avatar Integration**: Uses Avatar component for image badges with size mapping
- **Icon Handling**: Supports both ReactNode (SVG) and string (URL) icons
- **Remove Button**: Custom styled close button with hover effects
- **Compound Variants**: Uses CVA compound variants for style combinations
- **Design System**: Integrates with OKLCH color system

