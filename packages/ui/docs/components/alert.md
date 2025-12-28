# Alert

## Description

An alert component for displaying important messages to users. Supports variants and icon placement.

## Visual Design

- **Variants**: `default`, `destructive`
- Icon support with automatic spacing
- Border styling
- Responsive layout

## Use Cases

- Success messages
- Error alerts
- Warning notifications
- Information displays

## API

### Props

#### Alert

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "destructive"` | `"default"` | Visual variant |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Alert content |

#### AlertTitle

Heading for the alert.

#### AlertDescription

Description text for the alert.

### Exported Components

- `Alert` - Main alert container
- `AlertTitle` - Alert heading
- `AlertDescription` - Alert description

## Examples

### Basic Alert

```typescript
import { Alert, AlertTitle, AlertDescription } from '@ctesibius/meccs-ui';

<Alert>
  <AlertTitle>Alert Title</AlertTitle>
  <AlertDescription>Alert description text.</AlertDescription>
</Alert>
```

### With Icon

```typescript
import { AlertCircle } from 'lucide-react';

<Alert>
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>This is an alert message.</AlertDescription>
</Alert>
```

### Destructive

```typescript
<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

## Accessibility

- `role="alert"` for screen readers
- Proper heading hierarchy
- Icon spacing for readability

## Related Components

- **Toast** - For temporary notifications
- **AlertDialog** - For modal alerts

## Implementation Details

- Automatic icon spacing
- Variant system with CVA
- Design system integration

