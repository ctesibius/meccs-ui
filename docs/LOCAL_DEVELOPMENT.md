# Local Development Guide

This guide covers local development setup, testing, and building the MECCS UI library and demo.

## 🛠️ Prerequisites

- Node.js 18+ 
- npm 9+
- Git

## 📦 Initial Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd meccs-ui

# Install all dependencies
npm install
```

### 2. Verify Installation

```bash
# Check workspace packages
npm ls --workspaces

# Should show:
# meccs-ui@1.0.0
# ├── @meccs-ui/core@1.0.0
# └── meccs-ui-demo@1.0.0
```

## 🚀 Development Workflow

### Running the Demo App

```bash
# Start development server
npm run dev

# Or specifically for demo
npm run dev:demo

# Demo will be available at http://localhost:8080
```

### Building the Library

```bash
# Build library package
npm run build:ui

# Build with watch mode (for development)
npm run dev:ui

# Check build output
ls packages/ui/dist/
# Should contain: index.js, index.esm.js, index.d.ts, styles/
```

### Type Checking

```bash
# Type check library
npm run type-check

# Type check specific package
npm run type-check --workspace=packages/ui
```

## 🔧 Making Changes

### 1. Library Components

**Location**: `packages/ui/src/components/ui/`

**Example**: Adding a new button variant
```typescript
// packages/ui/src/components/ui/button.tsx
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
```

**Update exports**: Add to `packages/ui/src/index.ts`
```typescript
export * from './components/ui/button';
```

### 2. Demo Components

**Location**: `packages/demo/src/components/`

**Example**: Adding a new demo page
```typescript
// packages/demo/src/components/NewDemo.tsx
import { Button, Card } from '@meccs-ui/core';

export function NewDemo() {
  return (
    <Card>
      <Button>New Demo Button</Button>
    </Card>
  );
}
```

### 3. Design System Context

**Location**: `packages/ui/src/contexts/DesignSystemContext.tsx`

**Example**: Adding new design tokens
```typescript
interface DesignTokens {
  // ... existing tokens
  newToken: number;
}

const defaultTokens: DesignTokens = {
  // ... existing defaults
  newToken: 0,
};
```

## 🧪 Testing Changes

### 1. Component Testing

```bash
# Start demo app
npm run dev

# Navigate to components page
# http://localhost:8080/components

# Test your changes in real-time
```

### 2. Theme Customization Testing

```bash
# Use the floating config panel
# Click the settings icon in top-right

# Test theme changes
# Verify CSS variables update
# Check dark/light mode switching
```

### 3. CSS Export Testing

```bash
# Navigate to export page
# http://localhost:8080/export

# Customize theme
# Export CSS
# Verify generated CSS is correct
```

## 📦 Building for Production

### 1. Build Library

```bash
# Build library package
npm run build:ui

# Verify build output
ls packages/ui/dist/
# index.js (CommonJS)
# index.esm.js (ES Modules)
# index.d.ts (TypeScript declarations)
# styles/index.css (CSS file)
```

### 2. Build Demo

```bash
# Build demo package
npm run build:demo

# Preview built demo
npm run preview

# Demo will be available at http://localhost:4173
```

### 3. Build Both

```bash
# Build both packages
npm run build

# This runs: build:ui && build:demo
```

## 🔍 Debugging

### Common Issues

**1. Import Errors**
```bash
# Error: Cannot resolve '@meccs-ui/core'
# Solution: Ensure library is built
npm run build:ui
```

**2. TypeScript Errors**
```bash
# Error: Module not found
# Solution: Check exports in packages/ui/src/index.ts
npm run type-check
```

**3. CSS Not Loading**
```bash
# Error: Styles not applied
# Solution: Check CSS import in demo
# packages/demo/src/main.tsx should have:
import "@meccs-ui/core/styles";
```

**4. Workspace Dependencies**
```bash
# Error: Package not found
# Solution: Reinstall dependencies
rm -rf node_modules packages/*/node_modules
npm install
```

### Debug Commands

```bash
# Check workspace structure
npm ls --workspaces

# Check specific package dependencies
npm ls --workspace=packages/ui

# Check build output
ls -la packages/ui/dist/

# Check TypeScript compilation
npm run type-check --workspace=packages/ui
```

## 📁 File Structure Reference

### Library Package (`packages/ui/`)
```
packages/ui/
├── src/
│   ├── components/ui/     # All UI components
│   ├── contexts/          # Design system context
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities
│   ├── styles/            # CSS files
│   └── index.ts           # Main exports
├── package.json           # Package configuration
├── tsconfig.json          # TypeScript config
└── vite.config.ts         # Build configuration
```

### Demo Package (`packages/demo/`)
```
packages/demo/
├── src/
│   ├── pages/             # Demo pages
│   ├── components/        # Demo-specific components
│   ├── App.tsx            # Main app component
│   └── main.tsx           # App entry point
├── public/                # Static assets
├── package.json           # Package configuration
├── tsconfig.json          # TypeScript config
└── vite.config.ts         # Build configuration
```

## 🎯 Development Tips

### 1. Hot Reloading
- Demo app supports hot reloading
- Library changes require rebuild: `npm run build:ui`
- Use `npm run dev:ui` for watch mode

### 2. Component Development
- Start with existing components as templates
- Follow the established patterns
- Export new components in `index.ts`

### 3. Theme Development
- Use the design system context for dynamic theming
- Test both light and dark modes
- Verify CSS variables are generated correctly

### 4. Testing Strategy
- Test components in the demo app first
- Verify TypeScript types are correct
- Check CSS generation and export

## 🚀 Next Steps

1. **Make your changes** following the patterns above
2. **Test thoroughly** using the demo app
3. **Build the library** when ready
4. **Follow [PUBLISHING.md](./PUBLISHING.md)** to publish
5. **Share with customers** using [CUSTOMER_SETUP.md](./CUSTOMER_SETUP.md)

---

**Need help?** Check the demo app examples or review existing component implementations.
