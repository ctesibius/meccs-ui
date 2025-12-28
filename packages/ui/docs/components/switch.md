# Switch

## Description

An iOS-style toggle switch component for binary on/off states. Features a sliding thumb animation and smooth transitions.

## Visual Design

- Fixed size: 38px × 21px
- Pill-shaped track with circular thumb
- Smooth sliding animation (0.3s ease, 0.6s cubic-bezier when checked)
- Primary color when checked
- Hover effects on border
- Focus ring with color-mix

## Use Cases

- Settings toggles
- Feature enable/disable
- Notification preferences
- Dark mode toggle
- Binary options in forms
- Configuration switches

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| checked | `boolean` | - | Controlled checked state |
| defaultChecked | `boolean` | `false` | Uncontrolled default checked state |
| onCheckedChange | `(checked: boolean) => void` | - | Callback when checked state changes |
| disabled | `boolean` | - | Disabled state |
| className | `string` | - | Additional CSS classes |
| ...props | `ButtonHTMLAttributes` | - | Standard button attributes (excluding onChange) |

### Exported Components

- `Switch` - Main switch component

## Examples

### Basic Switch

```typescript
import { Switch } from '@ctesibius/meccs-ui';

<Switch />
<Switch defaultChecked />
```

### Controlled

```typescript
const [enabled, setEnabled] = useState(false);

<Switch checked={enabled} onCheckedChange={setEnabled} />
```

### With Label

```typescript
import { Switch, Label } from '@ctesibius/meccs-ui';

<div className="flex items-center gap-2">
  <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>
```

### Disabled

```typescript
<Switch disabled />
<Switch disabled defaultChecked />
```

## Accessibility

- Uses `role="switch"` for proper semantics
- `aria-checked` attribute for state
- `aria-disabled` for disabled state
- Keyboard navigation: Space to toggle
- Focus states clearly visible

## Related Components

- **Toggle** - Button-style toggle for actions (see [Toggle vs Switch comparison](#toggle-vs-switch))
- **Checkbox** - For checkbox-style selection
- **ThemeToggle** - Specialized theme switcher

## Toggle vs Switch

**Switch** and **Toggle** both represent binary states but serve different purposes:

- **Switch**: iOS-style toggle for settings/configuration (fixed 38×21px, no content, `role="switch"`, `aria-checked`)
- **Toggle**: Button-style for actions/toolbars (variable sizes, can contain icons/text, `aria-pressed`)

Use Switch for settings panels and feature toggles. Use Toggle for toolbar buttons and action toggles.

## Implementation Details

- **State Management**: Supports controlled and uncontrolled modes
- **Animation**: Custom CSS transitions with cubic-bezier easing
- **Thumb Position**: Calculated based on checked state (17px translation)
- **Design System**: Uses OKLCH color variables
- **Styling**: Component-specific CSS with design system variable mapping

