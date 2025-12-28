# Skeleton

## Description

A simple loading placeholder component that displays a pulsing animation. Used to indicate content is loading.

## Visual Design

- Pulsing animation (`animate-pulse`)
- Rounded corners (`rounded-md`)
- Muted background color (`bg-muted`)
- Fully customizable via className

## Use Cases

- Loading states for content
- Placeholder for images
- Placeholder for text blocks
- Card loading states
- Table row loading states

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes for sizing and styling |
| ...props | `HTMLAttributes<HTMLDivElement>` | - | Standard div attributes |

### Exported Components

- `Skeleton` - Skeleton loader component

## Examples

### Basic Skeleton

```typescript
import { Skeleton } from '@ctesibius/meccs-ui';

<Skeleton className="h-4 w-full" />
```

### Text Skeleton

```typescript
<div className="space-y-2">
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-3/4" />
  <Skeleton className="h-4 w-1/2" />
</div>
```

### Card Skeleton

```typescript
<Card>
  <CardHeader>
    <Skeleton className="h-6 w-32" />
    <Skeleton className="h-4 w-48" />
  </CardHeader>
  <CardContent>
    <Skeleton className="h-20 w-full" />
  </CardContent>
</Card>
```

### Avatar Skeleton

```typescript
<Skeleton className="h-10 w-10 rounded-full" />
```

### Image Skeleton

```typescript
<Skeleton className="h-48 w-full rounded-lg" />
```

### Table Row Skeleton

```typescript
<div className="space-y-2">
  {[1, 2, 3].map((i) => (
    <div key={i} className="flex gap-4">
      <Skeleton className="h-4 w-12" />
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-4 w-24" />
    </div>
  ))}
</div>
```

## Accessibility

- Uses semantic `<div>` element
- Consider adding `aria-label="Loading..."` for screen readers
- Should be replaced with actual content when loaded

## Related Components

- **Card** - Often used with Skeleton for loading cards
- **Table** - Skeleton rows for table loading
- **Avatar** - Skeleton for avatar loading

## Implementation Details

- **Animation**: Uses Tailwind's `animate-pulse` utility
- **Styling**: Minimal default styling, fully customizable
- **Performance**: Lightweight component with no dependencies
- **Design System**: Uses `bg-muted` from design tokens

