# Design Tokens Convention

## Problem Statement

The library has two places where default values can be defined:
1. **CSS variables** in `index.css` - Static defaults for consumers
2. **DesignSystemContext** - Dynamic defaults for configuration

Without standardization, these can get out of sync, confusing customers.

## Solution: Single Source of Truth

All default design token values are now defined in `src/constants/design-tokens.ts`.

### Structure

```typescript
// src/constants/design-tokens.ts
export const DEFAULT_PRIMARY_L = 0.6;
export const DEFAULT_PRIMARY_C = 0.15;
export const DEFAULT_PRIMARY_H = 142;
// ... etc
```

### Usage

#### 1. CSS Variables (index.css)
Currently manual, but values match constants:
```css
--primary: oklch(0.6 0.15 142);
--background: oklch(0.9 0 0);
```

#### 2. DesignSystemContext
Imports and uses the constants:
```typescript
import * as DefaultTokens from '../constants/design-tokens';

const defaultTokens = {
  primaryL: DefaultTokens.DEFAULT_PRIMARY_L,
  primaryC: DefaultTokens.DEFAULT_PRIMARY_C,
  // ...
}
```

## For Customers

### Without DesignSystemProvider

If you just import the library without wrapping in `DesignSystemProvider`:

```tsx
import { Button } from '@meccs-ui/core';
import '@meccs-ui/core/styles';
```

You get the static CSS defaults defined in `index.css`.

### With DesignSystemProvider

If you wrap your app with `DesignSystemProvider`:

```tsx
import { DesignSystemProvider } from '@meccs-ui/core';

<DesignSystemProvider>
  <App />
</DesignSystemProvider>
```

You can customize everything dynamically. The defaults come from `design-tokens.ts`, which match the CSS defaults initially.

### Customizing

Customers can override defaults in two ways:

#### 1. CSS Override
```css
@layer base {
  :root {
    --primary: oklch(0.6 0.15 200); /* Blue instead of green */
  }
}
```

#### 2. DesignSystemProvider
```tsx
const customTokens = {
  ...defaultTokens,
  primaryH: 200,
};

// Pass custom tokens or update via updateToken()
```

## Rule: Always Sync

When adding new design tokens:
1. Define constant in `design-tokens.ts`
2. Add to `defaultTokens` in `DesignSystemContext.tsx`
3. Add CSS variable in `index.css` (keep values in sync)
4. Document in this file

This ensures customers see the same defaults everywhere.

