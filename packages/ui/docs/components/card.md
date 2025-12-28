# Card

## Description

A flexible container component for displaying content with a header, body, and footer. Provides consistent styling and spacing for card-based layouts.

## Visual Design

- Rounded corners with `rounded-lg`
- Border using `border-border` from design system
- Background using `bg-card` with `text-card-foreground`
- Subtle shadow (`shadow-sm`)
- Consistent padding structure

## Use Cases

- Content cards in dashboards
- Product cards
- Article previews
- Settings panels
- Form containers
- Information displays

## API

### Props

All components accept standard HTML div attributes plus `className`.

#### Card

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

#### CardHeader

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

#### CardTitle

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

#### CardDescription

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

#### CardContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

#### CardFooter

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |

### Exported Components

- `Card` - Main container
- `CardHeader` - Header section with padding
- `CardTitle` - Title heading (h3)
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

## Examples

### Basic Card

```typescript
import { Card, CardHeader, CardTitle, CardContent } from '@ctesibius/meccs-ui';

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    Card content goes here
  </CardContent>
</Card>
```

### With Description

```typescript
<Card>
  <CardHeader>
    <CardTitle>Settings</CardTitle>
    <CardDescription>Manage your account settings</CardDescription>
  </CardHeader>
  <CardContent>
    Settings form...
  </CardContent>
</Card>
```

### With Footer

```typescript
<Card>
  <CardHeader>
    <CardTitle>Product</CardTitle>
  </CardHeader>
  <CardContent>
    Product details
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

## Accessibility

- Uses semantic HTML structure
- CardTitle uses `<h3>` for proper heading hierarchy
- CardDescription uses `<p>` for text content
- All components forward refs for DOM access

## Related Components

- **Alert** - For important messages
- **Dialog** - For modal content
- **Sheet** - For slide-out panels

## Implementation Details

- **Composition**: Composite component pattern
- **Spacing**: Uses consistent padding (`p-6`) throughout
- **Typography**: CardTitle uses `text-2xl font-semibold`
- **Layout**: Flexbox for CardFooter alignment

