# Storybook Stories Documentation

This directory contains all Storybook stories for the meccs-ui component library.

## Import Patterns

### Components - Always Use Raw Source

**Always import components from raw source using `@/` alias:**

```typescript
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { KanbanBlock } from '@/blocks/content/kanban/KanbanBlock';
```

**Why raw imports?**
- Enables hot reload during development
- Direct debugging of source code
- Faster development workflow
- CSS/design comes from raw components automatically

### Mock Data - Always Use Centralized File

**Always import mock data from the centralized file:**

```typescript
import {
  mockTasks,
  mockPayments,
  mockTableColumns,
  mockBarChartData,
  mockBarChartConfig,
  mockMetrics,
  mockTabs,
  // ... etc
} from '@/stories/mockdata';
```

**Why centralized mock data?**
- Consistency across all stories
- Single source of truth
- Easy to update and maintain
- Reusable across multiple stories

## Story Metadata Pattern

Every story should include design token references and source code locations:

```typescript
const meta = {
  title: 'Design System/Action/Button',
  component: Button,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Component description here.',
      },
    },
    // Design token references
    designTokens: {
      colors: ['--primary', '--primary-foreground', '--border'],
      spacing: ['--spacing-2', '--spacing-4'],
      typography: ['--font-size-sm', '--font-weight-medium'],
    },
    // Source code references
    sourceCode: {
      component: 'packages/ui/src/components/ui/button.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;
```

### Design Token Categories

Document the CSS variables used by the component:

- **Colors**: `--primary`, `--accent`, `--background`, `--foreground`, `--border`, `--muted`, `--muted-foreground`, semantic colors (`--success`, `--warning`, `--destructive`, `--info`), etc.
- **Spacing**: `--spacing-*` (from 8pt grid system: `--spacing-1`, `--spacing-2`, `--spacing-4`, etc.)
- **Typography**: `--font-size-*`, `--font-weight-*`, `--line-height-*`
- **Elevation**: `--shadow-*` (if applicable)
- **Shape**: `--radius` (if applicable)

### Source Code References

Document where the component and styles are located:

- **component**: Path to the component source file
- **styles**: Path to the main stylesheet (`packages/ui/src/styles/index.css`)

## Story Structure

### Basic Story

```typescript
export const Default: Story = {
  args: {
    children: 'Button',
  },
};
```

### Story with Render Function

```typescript
export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button leftIcon={<Mail className="h-4 w-4" />}>Email</Button>
      <Button rightIcon={<ArrowRight className="h-4 w-4" />}>Continue</Button>
    </div>
  ),
};
```

### Story with State

```typescript
export const Interactive: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState('tab1');
    return (
      <TabsBlock
        tabs={mockTabs}
        defaultValue="tab1"
        onValueChange={setActiveTab}
      />
    );
  },
};
```

## Content vs Design

**Important**: Stories provide **test content only**. CSS and design come from raw components.

- ✅ **Do**: Provide test data, content, and interaction examples
- ✅ **Do**: Use centralized mock data
- ✅ **Do**: Import components from raw source (`@/`)
- ❌ **Don't**: Override component styles in stories
- ❌ **Don't**: Create custom styled versions of components
- ❌ **Don't**: Hardcode colors, spacing, or other design tokens

## Mock Data File

All mock data is centralized in `mockdata.ts`. This file contains:

- **Task/Project Management**: `mockTasks`, task interfaces
- **Table Data**: `mockPayments`, `mockTableColumns`, payment interfaces
- **Chart Data**: `mockBarChartData`, `mockLineChartData`, `mockAreaChartData`, `mockDonutChartData`, chart configs
- **Dashboard Data**: `mockMetrics`, `mockQuickStats`, `mockActivities`, `mockRecentItems`
- **Navigation Data**: `mockTableOfContentsItems`, `mockTableOfContentsNestedItems`
- **Content Data**: `mockTabs`

See `mockdata.ts` for complete list of available mock data and TypeScript interfaces.

## File Organization

Stories are organized by category:

```
stories/
├── application/          # Application-level blocks
│   ├── KanbanBlock.stories.tsx
│   ├── TabsBlock.stories.tsx
│   └── DashboardBlock.stories.tsx
├── design-system/        # Design system components
│   ├── action/          # Action components (Button, Toggle, etc.)
│   ├── display/         # Display components (Badge, Avatar, etc.)
│   ├── input/           # Input components (Input, Select, etc.)
│   ├── layout/          # Layout components (Card, Tabs, etc.)
│   ├── overlay/         # Overlay components (Dialog, Popover, etc.)
│   ├── data/            # Data components (Table, DataTable, etc.)
│   ├── chart/           # Chart components
│   └── ...
└── mockdata.ts          # Centralized mock data
```

## Best Practices

1. **Consistency**: Use the same mock data across related stories
2. **Documentation**: Always include design token and source code references
3. **Examples**: Show multiple variants and use cases
4. **Interactivity**: Include interactive examples when applicable
5. **Accessibility**: Test with keyboard navigation and screen readers
6. **Responsive**: Test at different viewport sizes

## Adding New Stories

When adding a new story:

1. Create the story file in the appropriate category directory
2. Import components from `@/` (raw source)
3. Import mock data from `@/stories/mockdata`
4. Add design token references in `parameters.designTokens`
5. Add source code references in `parameters.sourceCode`
6. Follow the existing story patterns
7. Add new mock data to `mockdata.ts` if needed

## Questions?

For questions about:
- **Component usage**: See component source files
- **Design tokens**: See `packages/ui/src/styles/index.css`
- **Mock data**: See `mockdata.ts`
- **Storybook configuration**: See `.storybook/main.ts`

