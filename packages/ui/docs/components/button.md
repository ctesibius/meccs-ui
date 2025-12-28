# Button

## Description

A versatile button component with multiple variants, sizes, and states. Supports loading states, icons, active states, and can be used as a child component via the `asChild` prop.

## Visual Design

- **Variants**: `default`, `destructive`, `success`, `warning`, `info`, `outline`, `secondary`, `ghost`, `link`
- **Sizes**: `default`, `sm`, `lg`, `icon`
- **Features**: 
  - Gradient backgrounds with inset shadows for depth
  - Focus rings with color-mix for accessibility
  - Active state variants: `primary`, `accent`, `underline`, `badge`, `soft`, `muted`, `custom`
  - Loading spinner support
  - Left and right icon support

## Use Cases

- Primary actions in forms and dialogs
- Navigation buttons
- Icon-only buttons for toolbars
- Destructive actions (delete, remove)
- Success/warning/info actions with semantic colors
- Link-style buttons for secondary actions
- Active state indicators in navigation

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | Visual style variant |
| size | `"default" \| "sm" \| "lg" \| "icon"` | `"default"` | Size of the button |
| asChild | `boolean` | `false` | Render as child component (uses Slot) |
| isLoading | `boolean` | `false` | Show loading spinner and disable button |
| leftIcon | `React.ReactNode` | - | Icon to display on the left |
| rightIcon | `React.ReactNode` | - | Icon to display on the right |
| active | `boolean` | - | Whether button is in active state |
| activeVariant | `"primary" \| "accent" \| "underline" \| "badge" \| "soft" \| "muted" \| "custom"` | `"primary"` | Style for active state |
| className | `string` | - | Additional CSS classes |
| ...props | `ButtonHTMLAttributes` | - | All standard button HTML attributes |

### Exported Components

- `Button` - Main button component
- `buttonVariants` - CVA function for creating custom button styles

## Examples

### Basic Usage

```typescript
import { Button } from '@ctesibius/meccs-ui';

<Button>Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
```

### With Icons

```typescript
import { Button } from '@ctesibius/meccs-ui';
import { Save, Download } from 'lucide-react';

<Button leftIcon={<Save />}>Save</Button>
<Button rightIcon={<Download />}>Download</Button>
```

### Loading State

```typescript
<Button isLoading>Processing...</Button>
```

### Active States

```typescript
<Button active activeVariant="primary">Active Button</Button>
<Button active activeVariant="underline">Underlined</Button>
<Button active activeVariant="badge">With Badge</Button>
```

### Sizes

```typescript
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

## Accessibility

- Uses semantic `<button>` element
- Focus-visible states with ring indicators
- Disabled state properly handled
- Loading state disables interaction
- ARIA attributes supported via standard HTML props
- Keyboard navigation: Enter/Space to activate

## Related Components

- **Badge** - For status indicators and labels
- **Toggle** - For toggleable button states
- **Switch** - For binary on/off controls

## Implementation Details

- **State Management**: Stateless component, controlled via props
- **Styling**: Uses CVA (class-variance-authority) for variant management
- **Design System**: Integrates with OKLCH color system via CSS variables
- **Gradients**: Uses gradient overlays for depth effect
- **Focus Management**: Custom focus rings using color-mix for theme-aware colors

