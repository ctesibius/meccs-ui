# ThemeToggle

## Description

A theme toggle component for switching between light, dark, and system themes. Supports button and radio group modes.

## Visual Design

- **Modes**: `button`, `radio`
- **Orientations**: `horizontal`, `vertical` (radio mode)
- Icon indicators (Sun, Moon, Monitor)
- Smooth transitions

## Use Cases

- Theme switching
- Settings panels
- Navigation bars
- User preferences

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"default" \| "sm" \| "lg" \| "icon"` | `"icon"` | Button size (button mode) |
| mode | `"button" \| "radio"` | `"button"` | Display mode |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Radio group orientation |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `ThemeToggle` - Theme toggle component

## Examples

### Button Mode

```typescript
import { ThemeToggle, ThemeProvider } from '@ctesibius/meccs-ui';

<ThemeProvider defaultTheme="system">
  <ThemeToggle />
</ThemeProvider>
```

### Radio Mode

```typescript
<ThemeToggle mode="radio" orientation="horizontal" />
```

## Accessibility

- Keyboard navigation
- ARIA attributes
- Screen reader support

## Related Components

- **RadioGroup** - Used in radio mode
- **Button** - Used in button mode

## Implementation Details

- Requires ThemeProvider
- Cycles through light/dark/system
- Hydration handling

