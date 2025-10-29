# MECCS UI - Design System Library

A comprehensive, customizable design system for SaaS applications built with React and Tailwind CSS.

## Installation

```bash
npm install @meccs-ui/core
```

## Quick Start

### 1. Import Styles

In your main entry file (`main.tsx` or `index.tsx`):

```typescript
import "@meccs-ui/core/styles";
```

### 2. Import Components

```typescript
import { Button, Card, Input, Dialog } from "@meccs-ui/core";
```

### 3. Use Components

```tsx
<Card className="p-6">
  <Button>Click me</Button>
  <Input placeholder="Enter text..." />
</Card>
```

## Configuration

### Tailwind Setup

Create or update your `tailwind.config.ts`:

```typescript
import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/@meccs-ui/core/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // MECCS UI will automatically extend with its design tokens
    },
  },
  plugins: [],
} satisfies Config;
```

### CSS Variables

The library uses OKLCH color space for better color consistency. All CSS variables are defined:

```css
:root {
  --primary: oklch(0.6 0.15 142);
  --background: oklch(1 0 0);
  --card: oklch(1 0 0);
  /* ... more variables */
}
```

## Customization

### Override Design Tokens

You can override any design token in your own CSS file:

```css
@layer base {
  :root {
    --primary: oklch(0.6 0.15 200); /* Change to blue */
    --radius: 0.75rem; /* Custom border radius */
  }
}
```

### Using the Design System Context

```tsx
import { useDesignSystem } from "@meccs-ui/core";

function MyComponent() {
  const { tokens, updateToken } = useDesignSystem();
  
  return (
    <Button onClick={() => updateToken('primaryHue', 200)}>
      Change Color
    </Button>
  );
}
```

## Utility Classes

The library includes several utility classes for common patterns:

### Cards
```tsx
<div className="card-container">
  {/* Content */}
</div>
```

### Buttons
```tsx
<button className="btn-primary-custom">Primary Button</button>
<button className="btn-secondary-custom">Secondary Button</button>
```

### Inputs
```tsx
<input className="input-custom" placeholder="Enter text..." />
```

### Glass Effect
```tsx
<div className="glass-effect">
  {/* Content with backdrop blur */}
</div>
```

## Available Components

- `Button` - Primary, secondary, outline, ghost, destructive, link variants
- `Card` - Container with header, content, footer support
- `Input` - Text input with variants
- `Textarea` - Multi-line text input
- `Select` - Dropdown selection
- `Switch` - Toggle switch
- `Checkbox` - Checkbox input
- `RadioGroup` - Radio button groups
- `Slider` - Range slider
- `Dialog` - Modal dialogs
- `Tooltip` - Hover tooltips
- `DropdownMenu` - Context menus
- `Avatar` - User avatars
- `Badge` - Status badges
- `Tabs` - Tab navigation
- `Accordion` - Collapsible content
- `Alert` - Alert messages
- `Table` - Data tables
- `Progress` - Progress bars
- `Separator` - Divider lines
- `Skeleton` - Loading placeholders

And many more...

## Theme Support

The library supports automatic dark mode via CSS:

```tsx
import { useTheme } from "@meccs-ui/core";

function App() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
    </div>
  );
}
```

## Color System

MECCS UI uses **OKLCH color space** for:
- Better perceptual uniformity
- More predictable color mixing
- Consistent accessibility across themes

All colors are defined with three values: `L` (lightness), `C` (chroma), `H` (hue).

Example:
```css
--primary: oklch(0.6 0.15 142);
/* L=60%, C=15%, H=142° (green) */
```

## Documentation

For detailed component documentation, visit: [docs.meccsui.com](https://docs.meccsui.com)

## Support

For issues and questions: [GitHub Issues](https://github.com/your-org/meccs-ui/issues)

