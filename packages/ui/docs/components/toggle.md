# Toggle

## Description

A button-style toggle component that can be pressed or unpressed. Designed for toolbar buttons, icon buttons, and action toggles. Can contain icons or text content.

## Visual Design

- **Variants**: `default`, `outline`
- **Sizes**: `sm`, `default`, `lg`
- Button-style appearance
- Pressed state with accent background
- Hover states with muted background
- Focus ring for accessibility

## Use Cases

- Toolbar buttons (Bold, Italic, Underline)
- Icon buttons with pressed states
- Action toggles
- Standalone toggle buttons
- Can be grouped with ToggleGroup

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "outline"` | `"default"` | Visual style variant |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size of the toggle |
| pressed | `boolean` | - | Controlled pressed state |
| defaultPressed | `boolean` | `false` | Uncontrolled default pressed state |
| onPressedChange | `(pressed: boolean) => void` | - | Callback when pressed state changes |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Icon or text content |
| ...props | `ButtonHTMLAttributes` | - | Standard button attributes |

### Exported Components

- `Toggle` - Main toggle component
- `toggleVariants` - CVA function for custom toggle styles

## Examples

### Basic Toggle

```typescript
import { Toggle } from '@ctesibius/meccs-ui';

<Toggle>Toggle</Toggle>
<Toggle defaultPressed>Pressed</Toggle>
```

### With Icons

```typescript
import { Toggle } from '@ctesibius/meccs-ui';
import { Bold, Italic, Underline } from 'lucide-react';

<Toggle>
  <Bold className="h-4 w-4" />
</Toggle>
<Toggle defaultPressed>
  <Italic className="h-4 w-4" />
</Toggle>
```

### Variants

```typescript
<Toggle variant="default">Default</Toggle>
<Toggle variant="outline">Outline</Toggle>
```

### Sizes

```typescript
<Toggle size="sm">Small</Toggle>
<Toggle size="default">Default</Toggle>
<Toggle size="lg">Large</Toggle>
```

### Controlled

```typescript
const [pressed, setPressed] = useState(false);

<Toggle pressed={pressed} onPressedChange={setPressed}>
  Controlled Toggle
</Toggle>
```

## Accessibility

- Uses semantic `<button>` element
- `aria-pressed` attribute for state
- `data-state` attribute ("on" or "off")
- Keyboard navigation: Space/Enter to toggle
- Focus states with ring indicator

## Related Components

- **ToggleGroup** - For grouped toggle buttons
- **Switch** - For iOS-style toggle switches (see [Switch vs Toggle comparison](#switch-vs-toggle))
- **Button** - For regular buttons

## Switch vs Toggle

**Toggle** and **Switch** both represent binary states but serve different purposes:

- **Switch**: iOS-style toggle for settings/configuration (fixed size, no content, `role="switch"`)
- **Toggle**: Button-style for actions/toolbars (variable size, can contain icons/text, `aria-pressed`)

Use Switch for settings panels and feature toggles. Use Toggle for toolbar buttons and action toggles.

## Implementation Details

- **State Management**: Supports controlled and uncontrolled modes
- **Styling**: Uses CVA for variant management
- **Design System**: Integrates with OKLCH color system
- **Shared Variants**: ToggleGroup uses the same toggleVariants

