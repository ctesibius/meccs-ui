# Avatar

## Description

An avatar component for displaying user profile pictures or initials. Supports multiple sizes and an enhanced variant with button-like styling.

## Visual Design

- **Variants**: `default`, `enhanced`
- **Sizes**: `sm`, `default`, `lg`
- Circular shape
- Fallback to initials
- Enhanced variant with shadows and gradients

## Use Cases

- User profiles
- Profile pictures
- User lists
- Navigation avatars

## API

### Props

#### Avatar

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "enhanced"` | `"default"` | Visual variant |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| className | `string` | - | Additional CSS classes |

#### AvatarImage

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| src | `string` | - | Image source URL |
| alt | `string` | - | Alt text |

#### AvatarFallback

Fallback content (usually initials).

### Exported Components

- `Avatar` - Container component
- `AvatarImage` - Image component
- `AvatarFallback` - Fallback component

## Examples

### Basic Avatar

```typescript
import { Avatar, AvatarImage, AvatarFallback } from '@ctesibius/meccs-ui';

<Avatar>
  <AvatarImage src="/avatar.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

### Sizes

```typescript
<Avatar size="sm">...</Avatar>
<Avatar size="default">...</Avatar>
<Avatar size="lg">...</Avatar>
```

### Enhanced Variant

```typescript
<Avatar variant="enhanced">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>
```

## Accessibility

- Proper alt text support
- Fallback for missing images
- Screen reader friendly

## Related Components

- **Badge** - Can include avatars
- **Button** - For clickable avatars

## Implementation Details

- Image loading with fallback
- Enhanced variant with CSS effects
- Size variants with CVA

