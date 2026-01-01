# Storybook Stories - Improvement Action List

## Goal
Ensure that whatever is shown in Storybook is exactly what users get when they import components/blocks, unless they explicitly override it.

## Principles
1. **Raw Imports Only**: All components/blocks must import from `@/` (raw source)
2. **Story Controls**: All configurable props should have argTypes for Storybook controls
3. **No Custom Styling**: Stories should not add custom styles that users won't get
4. **Consistent Patterns**: Use centralized mockdata and follow established patterns

---

## Stories Status & Actions Required

### ✅ Already Complete (12 stories)
These stories already have:
- Raw imports from `@/`
- Proper argTypes
- Design token references
- Source code references

1. `design-system/action/Button.stories.tsx` ✅
2. `design-system/display/Badge.stories.tsx` ✅
3. `application/KanbanBlock.stories.tsx` ✅
4. `application/TabsBlock.stories.tsx` ✅
5. `design-system/data/DataTable.stories.tsx` ✅
6. `design-system/data/DataTableAdvanced.stories.tsx` ✅
7. `application/DashboardBlock.stories.tsx` ✅
8. `design-system/chart/BarChart.stories.tsx` ✅
9. `design-system/chart/LineChart.stories.tsx` ✅
10. `design-system/chart/AreaChart.stories.tsx` ✅
11. `design-system/chart/DonutChart.stories.tsx` ✅
12. `design-system/chart/BarList.stories.tsx` ✅

---

## Stories Needing argTypes (30 stories with partial argTypes)

### Input Components (10 stories)

#### 1. `design-system/input/Input.stories.tsx`
**Status**: Has argTypes but needs enhancement
**Actions**:
- ✅ Already has: `size`, `type`, `required`, `disabled`, `error`, `helperText`
- Add to Default story: Use `args` instead of hardcoded props
- Ensure all stories use args from controls

#### 2. `design-system/input/Select.stories.tsx`
**Status**: Has basic argTypes
**Actions**:
- ✅ Already has: `searchable`, `multiple`, `disabled`
- Add: `open`, `defaultOpen`, `maxDisplay`, `searchPlaceholder`, `emptyText`
- Update Default story to use args

#### 3. `design-system/input/Textarea.stories.tsx`
**Actions**:
- Add argTypes: `size`, `required`, `disabled`, `error`, `helperText`, `rows`, `cols`
- Update Default story to use args

#### 4. `design-system/input/Checkbox.stories.tsx`
**Actions**:
- Add argTypes: `checked`, `defaultChecked`, `disabled`, `required`, `indeterminate`
- Update Default story to use args

#### 5. `design-system/input/Switch.stories.tsx`
**Actions**:
- Add argTypes: `checked`, `defaultChecked`, `disabled`, `required`
- Update Default story to use args

#### 6. `design-system/input/RadioGroup.stories.tsx`
**Status**: Has argTypes
**Actions**:
- Verify all props are covered
- Update Default story to use args

#### 7. `design-system/input/Slider.stories.tsx`
**Actions**:
- Add argTypes: `value`, `defaultValue`, `min`, `max`, `step`, `disabled`, `orientation`
- Update Default story to use args

#### 8. `design-system/input/NumberField.stories.tsx`
**Actions**:
- Add argTypes: `value`, `defaultValue`, `min`, `max`, `step`, `disabled`, `required`, `error`
- Update Default story to use args

#### 9. `design-system/input/Search.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `expanded`, `defaultExpanded`, `showClearButton`, `disabled`, `placeholder`
- Update Default story to use args

#### 10. `design-system/input/FileUpload.stories.tsx`
**Actions**:
- Add argTypes: `accept`, `maxSize`, `maxFiles`, `disabled`, `showPreview`, `multiple`
- Update Default story to use args

#### 11. `design-system/input/ColorPicker.stories.tsx`
**Actions**:
- Add argTypes: `value`, `variant`, `disabled`
- Update Default story to use args

#### 12. `design-system/input/ColorSlider.stories.tsx`
**Actions**:
- Add argTypes: `value`, `defaultValue`, `disabled`, `orientation`
- Update Default story to use args

#### 13. `design-system/input/DatePicker.stories.tsx`
**Status**: Has argTypes
**Actions**:
- Verify all props are covered
- Update Default story to use args

#### 14. `design-system/input/Label.stories.tsx`
**Actions**:
- Add argTypes: `required`, `disabled`, `htmlFor`
- Update Default story to use args

---

### Layout Components (9 stories)

#### 15. `design-system/layout/Card.stories.tsx`
**Status**: No argTypes
**Actions**:
- Add argTypes: `className` (for shadow, border, radius variants)
- Note: Card is mostly composition-based, argTypes may be limited
- Ensure all examples use raw Card components

#### 16. `design-system/layout/Tabs.stories.tsx`
**Status**: Has argTypes
**Actions**:
- ✅ Already has: `variant`, `size`, `orientation`
- Add: `defaultValue`, `value`, `onValueChange`
- Update Default story to use args

#### 17. `design-system/layout/Accordion.stories.tsx`
**Actions**:
- Add argTypes: `type`, `defaultValue`, `value`, `collapsible`, `disabled`
- Update Default story to use args

#### 18. `design-system/layout/Collapsible.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `disabled`
- Update Default story to use args

#### 19. `design-system/layout/Carousel.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `opts` (autoplay, loop, etc.)
- Update Default story to use args

#### 20. `design-system/layout/ScrollArea.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `type`
- Update Default story to use args

#### 21. `design-system/layout/Resizable.stories.tsx`
**Actions**:
- Add argTypes: `direction`, `defaultSizes`, `minSizes`, `maxSizes`
- Update Default story to use args

#### 22. `design-system/layout/Group.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `spacing`, `wrap`
- Update Default story to use args

#### 23. `design-system/layout/Separator.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `decorative`
- Update Default story to use args

#### 24. `design-system/layout/AspectRatio.stories.tsx`
**Actions**:
- Add argTypes: `ratio`
- Update Default story to use args

---

### Overlay Components (9 stories)

#### 25. `design-system/overlay/Dialog.stories.tsx`
**Status**: No argTypes
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `modal`
- Update Default story to use args

#### 26. `design-system/overlay/Popover.stories.tsx`
**Status**: No argTypes
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `side`, `align`, `sideOffset`
- Update Default story to use args

#### 27. `design-system/overlay/Sheet.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `side`, `size`
- Update Default story to use args

#### 28. `design-system/overlay/Drawer.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `direction`
- Update Default story to use args

#### 29. `design-system/overlay/Tooltip.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `side`, `align`, `delayDuration`
- Update Default story to use args

#### 30. `design-system/overlay/HoverCard.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `side`, `align`, `openDelay`, `closeDelay`
- Update Default story to use args

#### 31. `design-system/overlay/ContextMenu.stories.tsx`
**Actions**:
- Add argTypes: `side`, `align`, `sideOffset`
- Update Default story to use args

#### 32. `design-system/overlay/DropdownMenu.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`, `side`, `align`, `sideOffset`
- Update Default story to use args

#### 33. `design-system/overlay/Command.stories.tsx`
**Actions**:
- Add argTypes: `shouldFilter`, `filter`, `loop`, `label`
- Update Default story to use args

---

### Display Components (4 stories)

#### 34. `design-system/display/Avatar.stories.tsx`
**Actions**:
- Add argTypes: `size`, `fallback`
- Update Default story to use args

#### 35. `design-system/display/Calendar.stories.tsx`
**Actions**:
- Add argTypes: `mode`, `selected`, `defaultSelected`, `disabled`, `locale`
- Update Default story to use args

#### 36. `design-system/display/Timeline.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `variant`
- Update Default story to use args

#### 37. `design-system/display/TableOfContents.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `autoDetect`, `headingSelector`, `enableScrollSpy`, `title`
- Update Default story to use args

---

### Navigation Components (4 stories)

#### 38. `design-system/navigation/Sidebar.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `collapsible`, `collapsed`, `defaultCollapsed`
- Update Default story to use args

#### 39. `design-system/navigation/Breadcrumb.stories.tsx`
**Actions**:
- Add argTypes: `separator`, `maxItems`
- Update Default story to use args

#### 40. `design-system/navigation/NavigationMenu.stories.tsx`
**Actions**:
- Add argTypes: `orientation`, `delayDuration`
- Update Default story to use args

#### 41. `design-system/navigation/Pagination.stories.tsx`
**Actions**:
- Add argTypes: `currentPage`, `totalPages`, `pageSize`, `showFirstLast`, `showPrevNext`
- Update Default story to use args

#### 42. `design-system/navigation/Tree.stories.tsx`
**Actions**:
- Add argTypes: `defaultExpanded`, `expanded`
- Update Default story to use args

---

### Feedback Components (7 stories)

#### 43. `design-system/feedback/Alert.stories.tsx`
**Actions**:
- Add argTypes: `variant`
- Update Default story to use args

#### 44. `design-system/feedback/AlertDialog.stories.tsx`
**Actions**:
- Add argTypes: `open`, `defaultOpen`
- Update Default story to use args

#### 45. `design-system/feedback/Progress.stories.tsx`
**Actions**:
- Add argTypes: `value`, `max`, `variant`
- Update Default story to use args

#### 46. `design-system/feedback/Rating.stories.tsx`
**Actions**:
- Add argTypes: `value`, `defaultValue`, `max`, `readOnly`, `disabled`, `size`
- Update Default story to use args

#### 47. `design-system/feedback/Skeleton.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `className` (for size/shape)
- Update Default story to use args

#### 48. `design-system/feedback/Toast.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `duration`, `action`
- Update Default story to use args

#### 49. `design-system/feedback/Toaster.stories.tsx`
**Actions**:
- Note: Toaster is a provider, may not need argTypes
- Ensure proper usage examples

#### 50. `design-system/feedback/Sonner.stories.tsx`
**Actions**:
- Note: Sonner is a provider, may not need argTypes
- Ensure proper usage examples

---

### Data Components (2 stories)

#### 51. `design-system/data/Table.stories.tsx`
**Actions**:
- Note: Table is composition-based
- Ensure all examples use raw Table components

#### 52. `design-system/data/Files.stories.tsx`
**Actions**:
- Add argTypes: `multiple`, `accept`, `maxSize`
- Update Default story to use args

---

### Action Components (3 stories)

#### 53. `design-system/action/Toggle.stories.tsx`
**Actions**:
- Add argTypes: `pressed`, `defaultPressed`, `disabled`, `variant`, `size`
- Update Default story to use args

#### 54. `design-system/action/ToggleGroup.stories.tsx`
**Actions**:
- Add argTypes: `type`, `value`, `defaultValue`, `disabled`, `variant`, `size`
- Update Default story to use args

#### 55. `design-system/action/ThemeToggle.stories.tsx`
**Actions**:
- Note: ThemeToggle may not need argTypes (it's a specific use case)
- Ensure proper usage examples

---

### Chart Components (1 story)

#### 56. `design-system/chart/Chart.stories.tsx`
**Actions**:
- Add argTypes: `config`, `className`
- Update Default story to use args

---

### Application Blocks (4 stories)

#### 57. `application/SidebarLayout.stories.tsx`
**Actions**:
- Add argTypes: `sidebarCollapsible`, `sidebarVariant`, `sidebarSide`, `collapsible`
- Update Default story to use args

#### 58. `application/ThreeColumnLayout.stories.tsx`
**Actions**:
- Add argTypes: `defaultNavbarItemId`, `defaultContentId`
- Update Default story to use args

#### 59. `application/WorkspaceDashboardBlock.stories.tsx`
**Actions**:
- Review and add argTypes for all configurable props
- Update Default story to use args

#### 60. `application/MetricCard.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `trend`, `change`, `icon`
- Update Default story to use args

#### 61. `application/LoginBlock.stories.tsx`
**Actions**:
- Add argTypes: `variant`, `showForgotPassword`, `showSignUp`
- Update Default story to use args

---

## General Actions for All Stories

### 1. Import Verification
- [ ] Verify all stories import from `@/` (raw source)
- [ ] No imports from `@meccs-ui/core` or `@ctesibius/meccs-ui`
- [ ] All supporting components (Button, Card, etc.) also use raw imports

### 2. argTypes Setup
- [ ] Add argTypes for all configurable props
- [ ] Use appropriate control types: `select`, `boolean`, `text`, `number`, `range`
- [ ] Add descriptions for each argType
- [ ] Set default values where appropriate

### 3. Default Story with Args
- [ ] Update Default story to use `args` from controls
- [ ] Example:
  ```typescript
  export const Default: Story = {
    args: {
      variant: 'default',
      size: 'default',
      disabled: false,
    },
  };
  ```

### 4. Remove Custom Styling
- [ ] Remove any inline styles that users won't get
- [ ] Remove custom className overrides that aren't part of component API
- [ ] Use only component props and design tokens

### 5. Design Token References
- [ ] Add `designTokens` to parameters (colors, spacing, typography)
- [ ] Add `sourceCode` to parameters (component path, styles path)

### 6. Mock Data Usage
- [ ] Import mock data from `@/stories/mockdata`
- [ ] Don't define inline mock data
- [ ] Use consistent data across related stories

---

## Priority Order

### High Priority (Most Used Components)
1. Input components (Input, Select, Textarea, Checkbox, Switch)
2. Layout components (Card, Tabs, Accordion)
3. Overlay components (Dialog, Popover, Sheet, Drawer)
4. Application blocks (SidebarLayout, ThreeColumnLayout)

### Medium Priority
5. Navigation components
6. Display components
7. Feedback components

### Low Priority
8. Action components (Toggle, ToggleGroup)
9. Chart components
10. Data components

---

## Implementation Checklist Template

For each story file:

```typescript
// ✅ Verify imports
import { Component } from '@/components/ui/component'; // Raw import

// ✅ Add argTypes
const meta = {
  // ...
  argTypes: {
    propName: {
      control: 'select', // or 'boolean', 'text', 'number'
      options: ['option1', 'option2'],
      description: 'Description of prop',
    },
  },
};

// ✅ Update Default story
export const Default: Story = {
  args: {
    propName: 'defaultValue',
  },
};

// ✅ Add design tokens
parameters: {
  designTokens: {
    colors: ['--primary', '--border'],
    spacing: ['--spacing-2', '--spacing-4'],
  },
  sourceCode: {
    component: 'packages/ui/src/components/ui/component.tsx',
    styles: 'packages/ui/src/styles/index.css',
  },
}
```

---

## Notes

1. **Composition-based components** (like Card, Table) may have limited argTypes since they're primarily about composition
2. **Provider components** (like Toaster, Sonner) may not need argTypes
3. **Complex components** may need multiple argTypes sections for different sub-components
4. **Some props** may not be suitable for controls (like callbacks, complex objects)

---

## Testing Checklist

After implementing changes:

- [ ] Storybook builds without errors
- [ ] All controls work in Storybook UI
- [ ] Default story matches what users get when importing
- [ ] No console errors or warnings
- [ ] Design tokens are correctly referenced
- [ ] Source code paths are correct
- [ ] Mock data is imported from centralized file

