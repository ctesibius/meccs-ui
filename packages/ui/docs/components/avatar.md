# Avatar

## Description

An avatar component for displaying user profile pictures or initials. Supports multiple sizes and an enhanced variant with button-like styling. Includes an `AvatarGroup` component for displaying multiple stacked avatars, perfect for project management scenarios where multiple team members are assigned to tasks.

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
- Project team assignments (using AvatarGroup)
- Task assignees (using AvatarGroup)
- Multiple user indicators (using AvatarGroup)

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

#### AvatarGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| avatars | `AvatarGroupItem[]` | - | Array of avatar items to display |
| maxCount | `number` | - | Maximum number of avatars to show before showing "+N" indicator |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant for all avatars |
| variant | `"default" \| "enhanced"` | `"default"` | Visual variant for all avatars |
| className | `string` | - | Additional CSS classes |

**AvatarGroupItem Interface:**

```typescript
interface AvatarGroupItem {
  src?: string;      // Optional image source URL
  alt?: string;      // Optional alt text
  fallback: string;  // Required fallback text (usually initials)
}
```

### Exported Components

- `Avatar` - Container component
- `AvatarImage` - Image component
- `AvatarFallback` - Fallback component
- `AvatarGroup` - Component for displaying multiple stacked avatars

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

### AvatarGroup - Stacked Avatars

Display multiple avatars in a stacked/overlapping layout, perfect for showing team assignments:

```typescript
import { AvatarGroup } from '@ctesibius/meccs-ui';

<AvatarGroup
  avatars={[
    { src: "/avatar1.jpg", alt: "John Doe", fallback: "JD" },
    { src: "/avatar2.jpg", alt: "Sarah Miller", fallback: "SM" },
    { fallback: "AL" }, // Works without image
  ]}
/>
```

### AvatarGroup with Max Count

Show a limited number of avatars with a "+N" indicator for remaining members:

```typescript
<AvatarGroup
  avatars={[
    { fallback: "JD" },
    { fallback: "SM" },
    { fallback: "AL" },
    { fallback: "RK" },
    { fallback: "MJ" },
  ]}
  maxCount={3} // Shows first 3 avatars + "+2" indicator
/>
```

### AvatarGroup Sizes

```typescript
<AvatarGroup size="sm" avatars={[...]} />
<AvatarGroup size="default" avatars={[...]} />
<AvatarGroup size="lg" avatars={[...]} />
```

### AvatarGroup Variants

```typescript
<AvatarGroup variant="default" avatars={[...]} />
<AvatarGroup variant="enhanced" avatars={[...]} />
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
- AvatarGroup uses negative margins for overlapping effect
- Border styling for visual separation between stacked avatars
- Automatic "+N" calculation when maxCount is exceeded

