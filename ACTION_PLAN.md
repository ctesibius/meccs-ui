# Quick Action Plan: Adding Missing Components

## Immediate Actions (Today)

### 1. Test Shadcn Integration
```bash
cd packages/ui
npx shadcn@latest add combobox
```

**Expected Result**: Combobox component added to `src/components/ui/combobox.tsx`

### 2. Add Top Priority Components

```bash
# Navigate to UI package
cd packages/ui

# Add missing essential components
npx shadcn@latest add combobox
npx shadcn@latest add command-menu  # If available
npx shadcn@latest search multi-select  # Search for multi-select

# Check what's available
npx shadcn@latest search
```

### 3. Export New Components

After adding each component, update `src/index.ts`:

```typescript
// Add to packages/ui/src/index.ts
export * from './components/ui/combobox';
export * from './components/ui/multi-select';
// etc.
```

### 4. Create Storybook Stories

For each new component, create a story:

```typescript
// packages/ui/src/stories/components/ui/Combobox.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from '../../../components/ui/combobox';

const meta: Meta<typeof Combobox> = {
  title: 'Components/UI/Combobox',
  component: Combobox,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Combobox>;

export const Default: Story = {
  args: {
    // Add props
  },
};
```

---

## This Week

### Missing Components to Add

| Component | Command | Priority |
|-----------|---------|----------|
| Combobox | `npx shadcn@latest add combobox` | HIGH |
| Multi-Select | Check registry | HIGH |
| File Upload | Custom build | HIGH |
| Stepper | Check blocks | MEDIUM |
| Timeline | Check community | MEDIUM |
| Rating | Custom build | LOW |
| Tree View | Check registry | LOW |

### Missing Blocks to Add

```bash
# Marketing blocks
npx shadcn@latest add blocks/hero-01
npx shadcn@latest add blocks/features-01
npx shadcn@latest add blocks/pricing-01
npx shadcn@latest add blocks/testimonials-01

# Application blocks
npx shadcn@latest add blocks/settings-01
npx shadcn@latest add blocks/profile-01
npx shadcn@latest add blocks/notifications-01

# Check what blocks are available
npx shadcn@latest search blocks
```

---

## Documentation Improvements

### 1. Create Getting Started Guide

Create `docs/getting-started.md`:

```markdown
# Getting Started with MECCS-UI

## Installation

\`\`\`bash
npm install @ctesibius/meccs-ui
\`\`\`

## Setup

### 1. Install Tailwind CSS

\`\`\`bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
\`\`\`

### 2. Configure Tailwind

\`\`\`typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@ctesibius/meccs-ui/dist/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
\`\`\`

### 3. Import Styles

\`\`\`typescript
// src/index.tsx or src/App.tsx
import '@ctesibius/meccs-ui/styles';
\`\`\`

### 4. Use Components

\`\`\`typescript
import { Button, Card } from '@ctesibius/meccs-ui';

function App() {
  return (
    <Card>
      <Button>Click me</Button>
    </Card>
  );
}
\`\`\`

## Theme Configuration

### Dark Mode

\`\`\`typescript
import { ThemeProvider } from '@ctesibius/meccs-ui';

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      {/* Your app */}
    </ThemeProvider>
  );
}
\`\`\`

## Next Steps

- Browse components in [Storybook](link-to-storybook)
- Check out [examples](../packages/local)
- Read [component documentation](./components.md)
\`\`\`

### 2. Add Component Documentation Template

Create `docs/component-template.md`:

```markdown
# Component Name

## Description

Brief description of what the component does.

## Installation

\`\`\`bash
npm install @ctesibius/meccs-ui
\`\`\`

## Usage

\`\`\`typescript
import { ComponentName } from '@ctesibius/meccs-ui';

function Example() {
  return <ComponentName />;
}
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| prop1 | string | - | Description |

## Examples

### Basic Example

\`\`\`typescript
<ComponentName prop1="value" />
\`\`\`

### Advanced Example

\`\`\`typescript
<ComponentName 
  prop1="value"
  prop2={true}
/>
\`\`\`

## Accessibility

- Keyboard navigation: ...
- Screen readers: ...
- ARIA attributes: ...

## Customization

### Styling

\`\`\`typescript
<ComponentName className="custom-class" />
\`\`\`

### Variants

\`\`\`typescript
<ComponentName variant="outline" />
\`\`\`
\`\`\`

---

## Testing Integration

### Test Adding a Component

```bash
# 1. Add combobox
cd packages/ui
npx shadcn@latest add combobox

# 2. Check if it was added
ls -la src/components/ui/combobox.tsx

# 3. Export it
echo "export * from './components/ui/combobox';" >> src/index.ts

# 4. Build
npm run build

# 5. Test in local app
cd ../local
npm run dev

# 6. Import and use
# In packages/local/src/App.tsx
# import { Combobox } from '@ctesibius/meccs-ui';
```

---

## Workflow for Each New Component

### Checklist

- [ ] Add component: `npx shadcn@latest add <component>`
- [ ] Verify file created: `src/components/ui/<component>.tsx`
- [ ] Customize colors to use OKLCH variables
- [ ] Adjust spacing to use your spacing scale
- [ ] Export in `src/index.ts`
- [ ] Create Storybook story
- [ ] Test in light mode
- [ ] Test in dark mode
- [ ] Add JSDoc comments
- [ ] Build package: `npm run build`
- [ ] Test in local app
- [ ] Commit changes

### Customization Script

For each component, update:

```typescript
// Before (shadcn default)
className="bg-slate-100 text-slate-900"

// After (your system)
className="fill-base-200 text-base-600"
```

```typescript
// Before (shadcn default)
className="rounded-md"

// After (your system)
className="rounded-lg" // Uses var(--radius)
```

---

## Community Resources

### Shadcn Community Registry

Check these for additional components:

1. **Official Registry**: https://ui.shadcn.com/docs/components
2. **Community Components**: https://ui.shadcn.com/blocks
3. **Third-party Registries**:
   - https://shadcn-extension.vercel.app/
   - https://magicui.design/
   - https://aceternity.com/components

### Adding from Community

```bash
# Some community components can be added via registry URL
npx shadcn@latest add https://registry-url.com/component-name
```

---

## Build & Publish Workflow

After adding components:

```bash
# 1. Build UI package
cd packages/ui
npm run build

# 2. Update version (if needed)
npm version patch  # or minor, or major

# 3. Publish (if you want to update published package)
npm publish

# 4. Update in consuming apps
cd ../local
npm install @ctesibius/meccs-ui@latest
```

---

## Next Steps

1. **Today**: Add combobox and test integration
2. **This Week**: Add top 5 priority components
3. **Next Week**: Add marketing blocks
4. **Next Month**: Complete documentation

## Questions to Consider

1. Do you want to add ALL shadcn components, or just fill specific gaps?
2. Should we create a script to automate the customization process?
3. Do you want to maintain compatibility with shadcn CLI for updates?
4. Should we create a custom registry for your organization?

---

## Automation Ideas

### Script to Add & Customize Components

```bash
#!/bin/bash
# add-component.sh

COMPONENT=$1

echo "Adding $COMPONENT from shadcn..."
npx shadcn@latest add $COMPONENT

echo "Exporting component..."
echo "export * from './components/ui/$COMPONENT';" >> src/index.ts

echo "Creating Storybook story..."
cat > "src/stories/components/ui/${COMPONENT^}.stories.tsx" << EOF
import type { Meta, StoryObj } from '@storybook/react';
import { ${COMPONENT^} } from '../../../components/ui/$COMPONENT';

const meta: Meta<typeof ${COMPONENT^}> = {
  title: 'Components/UI/${COMPONENT^}',
  component: ${COMPONENT^},
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ${COMPONENT^}>;

export const Default: Story = {};
EOF

echo "Building..."
npm run build

echo "Done! Component $COMPONENT added successfully."
echo "Next steps:"
echo "1. Customize colors in src/components/ui/$COMPONENT.tsx"
echo "2. Update Storybook story"
echo "3. Test in local app"
```

Usage:
```bash
chmod +x add-component.sh
./add-component.sh combobox
```
