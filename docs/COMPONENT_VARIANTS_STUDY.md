# COSS UI Component Variants Study

This document analyzes the UI components from the COSS project and documents the variants available for each component.

## Summary

**Total Components Analyzed:** 28 components

### Variant Complexity Ranking

**High Complexity (10+ combinations):**
1. ⭐⭐⭐ Button: **48 combinations** (6 variants × 8 sizes)
2. ⭐⭐⭐ Toast: **30 combinations** (5 types × 6 positions)
3. ⭐⭐ Badge: **24 combinations** (8 variants × 3 sizes)
4. ⭐ Toggle: **6 combinations** (2 variants × 3 sizes)

**Medium Complexity (3-9 combinations):**
5. Alert: **5 variants**
6. Input/Textarea: **3 sizes each**
7. Select: **3 sizes**

**Low Complexity (1-2 combinations):**
8. All other components (Card, Avatar, Table, etc.)

---

| Component | Variants | Sizes | Total Combinations |
|-----------|----------|-------|-------------------|
| Button | 6 | 7 | **48** |
| Toast | 5 | 6 | **30** |
| Badge | 8 | 3 | **24** |
| Toggle | 2 | 3 | **6** |
| Alert | 5 | 0 | **5** |
| Input | 3 | 0 | **3** |
| Textarea | 3 | 0 | **3** |
| Select | 3 | 0 | **3** |
| Tabs | 2 | 0 | **2** |
| Separator | 0 | 0 | **2** (orientation) |
| Sheet | 1 | 0 | **4** (sides) |
| Menu | 2 | 0 | **2** |
| Accordion | 0 | 0 | **1** |
| AlertDialog | 0 | 0 | **1** |
| Avatar | 0 | 0 | **1** |
| Card | 0 | 0 | **1** |
| Checkbox | 0 | 0 | **1** |
| Dialog | 0 | 0 | **1** |
| Label | 0 | 0 | **1** |
| Pagination | 0 | 0 | **1** |
| Popover | 0 | 0 | **1** |
| Progress | 0 | 0 | **1** |
| RadioGroup | 0 | 0 | **1** |
| Skeleton | 0 | 0 | **1** |
| Slider | 0 | 0 | **1** |
| Switch | 0 | 0 | **1** |
| Table | 0 | 0 | **1** |
| Tooltip | 0 | 0 | **1** |

---

## Detailed Component Analysis

### 1. Button Component
**Location:** `packages/ui/src/ui/button.tsx`

**Variants:**
- `default` - Primary button with shadow and inset effects
- `outline` - Transparent background with border
- `secondary` - Secondary color scheme
- `destructive` - Red/warning color scheme
- `destructive-outline` - Outlined version of destructive
- `ghost` - Minimal styling, transparent border
- `link` - Text link style with underline

**Sizes:**
- `default` - Standard height
- `xs` - Extra small (min-h-6)
- `sm` - Small (min-h-7)
- `lg` - Large (min-h-9)
- `xl` - Extra large (min-h-10)
- `icon` - Square icon button (size-8)
- `icon-sm` - Small icon button (size-7)
- `icon-lg` - Large icon button (size-9)

**Total combinations:** 48 (6 variants × 8 sizes)

---

### 2. Alert Component
**Location:** `packages/ui/src/ui/alert.tsx`

**Variants:**
- `default` - Default styling
- `info` - Blue/ informational color
- `success` - Green/success color
- `warning` - Yellow/warning color
- `error` - Red/error color

**Sizes:** None

**Total combinations:** 5 variants

---

### 3. Badge Component
**Location:** `packages/ui/src/ui/badge.tsx`

**Variants:**
- `default` - Primary color
- `destructive` - Red/destructive
- `outline` - Outlined style
- `secondary` - Secondary color
- `info` - Blue/info
- `success` - Green/success
- `warning` - Yellow/warning
- `error` - Red/error

**Sizes:**
- `default` - Standard size
- `sm` - Small
- `lg` - Large

**Total combinations:** 24 (8 variants × 3 sizes)

---

### 4. Card Component
**Location:** `packages/ui/src/ui/card.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Card
- CardHeader
- CardTitle
- CardDescription
- CardAction
- CardPanel (CardContent)
- CardFooter

**Total combinations:** 1 (composed structure)

---

### 5. Avatar Component
**Location:** `packages/ui/src/ui/avatar.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Avatar
- AvatarImage
- AvatarFallback

**Total combinations:** 1 (composed structure)

---

### 6. Tabs Component
**Location:** `packages/ui/src/ui/tabs.tsx`

**Variants:**
- `default` - Pills style with background
- `underline` - Underline indicator style

**Sizes:** None

**Total combinations:** 2 variants

---

### 7. AlertDialog Component
**Location:** `packages/ui/src/ui/alert-dialog.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- AlertDialog
- AlertDialogTrigger
- AlertDialogPortal
- AlertDialogBackdrop (AlertDialogOverlay)
- AlertDialogPopup (AlertDialogContent)
- AlertDialogHeader
- AlertDialogFooter
- AlertDialogTitle
- AlertDialogDescription
- AlertDialogClose

**Total combinations:** 1 (composed structure)

---

### 8. Table Component
**Location:** `packages/ui/src/ui/table.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Table
- TableHeader
- TableBody
- TableFooter
- TableHead
- TableRow
- TableCell
- TableCaption

**Total combinations:** 1 (composed structure)

---

### 9. Sheet Component
**Location:** `packages/ui/src/ui/sheet.tsx`

**Variants:** 
- Side variants: `top`, `right`, `bottom`, `left`

**Sizes:** None

**Additional props:**
- `showCloseButton` - Boolean to show/hide close button

**Total combinations:** 4 side variants

---

### 10. Dialog Component
**Location:** `packages/ui/src/ui/dialog.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Dialog
- DialogTrigger
- DialogPortal
- DialogBackdrop (DialogOverlay)
- DialogPopup (DialogContent)
- DialogHeader
- DialogFooter
- DialogTitle
- DialogDescription
- DialogClose

**Additional props:**
- `showCloseButton` - Boolean to show/hide close button

**Total combinations:** 1 (composed structure)

---

### 11. Select Component
**Location:** `packages/ui/src/ui/select.tsx`

**Variants:** None

**Sizes:**
- `sm` - Small trigger
- `default` - Standard trigger
- `lg` - Large trigger

**Sub-components:**
- Select (Root)
- SelectTrigger
- SelectValue
- SelectPopup (SelectContent)
- SelectItem
- SelectSeparator
- SelectGroup
- SelectGroupLabel

**Total combinations:** 3 sizes

---

### 12. Menu Component
**Location:** `packages/ui/src/ui/menu.tsx`

**Variants:**
- MenuItem: `default`, `destructive`
- MenuItem inset support

**Sizes:** None

**Sub-components:**
- Menu (DropdownMenu)
- MenuTrigger (DropdownMenuTrigger)
- MenuPopup (DropdownMenuContent)
- MenuGroup (DropdownMenuGroup)
- MenuItem (DropdownMenuItem)
- MenuCheckboxItem (DropdownMenuCheckboxItem)
- MenuRadioGroup (DropdownMenuRadioGroup)
- MenuRadioItem (DropdownMenuRadioItem)
- MenuGroupLabel (DropdownMenuLabel)
- MenuSeparator (DropdownMenuSeparator)
- MenuShortcut (DropdownMenuShortcut)
- MenuSub (DropdownMenuSub)
- MenuSubTrigger (DropdownMenuSubTrigger)
- MenuSubPopup (DropdownMenuSubContent)

**Total combinations:** 2 variants

---

### 13. Pagination Component
**Location:** `packages/ui/src/ui/pagination.tsx`

**Variants:** None
**Sizes:** None (inherits from Button)

**Sub-components:**
- Pagination
- PaginationContent
- PaginationLink (uses button variants)
- PaginationItem
- PaginationPrevious
- PaginationNext
- PaginationEllipsis

**Total combinations:** 1

---

### 14. Tooltip Component
**Location:** `packages/ui/src/ui/tooltip.tsx`

**Variants:** None

**Configurable properties:**
- `side` - "top" | "right" | "bottom" | "left" | "none"
- `align` - Alignment
- `sideOffset` - Offset

**Sub-components:**
- TooltipProvider
- Tooltip
- TooltipTrigger
- TooltipPopup (TooltipContent)

**Total combinations:** 4 sides × multiple aligns

---

### 15. Popover Component
**Location:** `packages/ui/src/ui/popover.tsx`

**Variants:** None

**Configurable properties:**
- `side` - "top" | "right" | "bottom" | "left"
- `align` - Alignment
- `sideOffset` - Offset

**Sub-components:**
- Popover
- PopoverTrigger
- PopoverPopup (PopoverContent)
- PopoverClose
- PopoverTitle
- PopoverDescription

**Total combinations:** Multiple (side + align combinations)

---

### 16. Input Component
**Location:** `packages/ui/src/ui/input.tsx`

**Variants:** None

**Sizes:**
- `sm` - Small input
- `default` - Standard input
- `lg` - Large input
- `number` - Can specify custom size as number

**Special handling for:**
- `type="search"`
- `type="file"`

**Total combinations:** 3 standard sizes + number variations

---

### 17. Checkbox Component
**Location:** `packages/ui/src/ui/checkbox.tsx`

**Variants:** None
**Sizes:** None

**States:**
- Checked
- Indeterminate
- Unchecked

**Total combinations:** 1 component with 3 states

---

### 18. Slider Component
**Location:** `packages/ui/src/ui/slider.tsx`

**Variants:** None
**Sizes:** None

**Configurable properties:**
- `min`, `max`, `value`, `defaultValue`
- `orientation` - horizontal | vertical

**Sub-components:**
- Slider
- SliderValue

**Total combinations:** 2 orientations

---

### 19. Toggle Component
**Location:** `packages/ui/src/ui/toggle.tsx`

**Variants:**
- `default` - Transparent border
- `outline` - Bordered style

**Sizes:**
- `sm` - Small (h-7)
- `default` - Standard (h-8)
- `lg` - Large (h-9)

**Total combinations:** 6 (2 variants × 3 sizes)

---

### 20. Accordion Component
**Location:** `packages/ui/src/ui/accordion.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Accordion
- AccordionItem
- AccordionTrigger
- AccordionPanel (AccordionContent)

**Total combinations:** 1 (composed structure)

---

### 21. Progress Component
**Location:** `packages/ui/src/ui/progress.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- Progress
- ProgressLabel
- ProgressTrack
- ProgressIndicator
- ProgressValue

**Total combinations:** 1

---

### 22. Switch Component
**Location:** `packages/ui/src/ui/switch.tsx`

**Variants:** None
**Sizes:** None

**States:**
- Checked
- Unchecked

**Total combinations:** 1 (2 states)

---

### 23. Skeleton Component
**Location:** `packages/ui/src/ui/skeleton.tsx`

**Variants:** None
**Sizes:** None

**Total combinations:** 1

---

### 24. RadioGroup Component
**Location:** `packages/ui/src/ui/radio-group.tsx`

**Variants:** None
**Sizes:** None

**Sub-components:**
- RadioGroup
- Radio (RadioGroupItem)

**Total combinations:** 1

---

### 25. Toast Component
**Location:** `packages/ui/src/ui/toast.tsx`

**Variants (types):**
- `loading` - Loading state
- `success` - Success message
- `error` - Error message
- `info` - Info message
- `warning` - Warning message

**Positions:**
- `top-left`
- `top-center`
- `top-right`
- `bottom-left`
- `bottom-center`
- `bottom-right`

**Sub-components:**
- ToastProvider
- Toast (via toastManager)

**Total combinations:** 5 types × 6 positions = 30 combinations

---

### 26. Label Component
**Location:** `packages/ui/src/ui/label.tsx`

**Variants:** None
**Sizes:** None

**Total combinations:** 1

---

### 27. Separator Component
**Location:** `packages/ui/src/ui/separator.tsx`

**Variants:** None

**Orientations:**
- `horizontal` - Default
- `vertical`

**Total combinations:** 2 orientations

---

### 28. Textarea Component
**Location:** `packages/ui/src/ui/textarea.tsx`

**Variants:** None

**Sizes:**
- `sm` - Small
- `default` - Standard
- `lg` - Large
- Custom number value

**Total combinations:** 3 standard sizes + number variations

---

## Key Observations

1. **Most Variant-Rich Component:** Button with 6 variants and 8 sizes (48 total combinations)

2. **Semantic Color Support:** Alert and Badge have extensive semantic color variants (info, success, warning, error)

3. **Composition Pattern:** Many components follow a composition pattern (Card, Avatar, Table, etc.) with sub-components rather than variants

4. **Size Variants:** Button, Badge, Select, Input, and Toggle have size variants

5. **Orientation Support:** Some components support different orientations (Tabs - horizontal/vertical, Sheet - 4 sides)

6. **Destructive Patterns:** Components that can be destructive (Button, Badge, MenuItem) have dedicated destructive variants

7. **Accessibility Focus:** Components use appropriate ARIA attributes and focus-visible states

8. **Styling Philosophy:** Heavy use of CSS custom properties (CSS variables) for theming and consistent use of shadow effects with before: pseudo-elements

## Recommendations for meccs-ui

Based on this study, consider:

1. **Button Component** needs the most comprehensive variant system (6 variants × 8 sizes = 48 combinations)

2. **Semantic color variants** (info, success, warning, error) should be considered for:
   - Badge (8 variants including semantic colors)
   - Alert (5 variants with semantic colors)
   - Toast (5 types with semantic states)

3. **Size variants** are important for interactive elements:
   - Button: 8 sizes (xs, sm, default, lg, xl, icon, icon-sm, icon-lg)
   - Input: 3 sizes (sm, default, lg)
   - Textarea: 3 sizes (sm, default, lg)
   - Select: 3 sizes (sm, default, lg)
   - Badge: 3 sizes (sm, default, lg)
   - Toggle: 3 sizes (sm, default, lg)

4. **Composition patterns** work well for complex components:
   - Card, Dialog, AlertDialog, Table, Avatar, Accordion
   - Progress, RadioGroup, etc.

5. **Orientation and positioning** variants for layout-dependent components:
   - Sheet: 4 sides (top, right, bottom, left)
   - Separator: 2 orientations (horizontal, vertical)
   - Slider: 2 orientations (horizontal, vertical)
   - Tooltip & Popover: Multiple side/align combinations
   - Toast: 6 positions (top/bottom × left/center/right)

6. **Special considerations:**
   - Toast has the most flexibility: 5 types × 6 positions = 30 combinations
   - Components with destructive variants: Button, Badge, MenuItem
   - Components with ghost variants: Button
   - Components with link variants: Button

## Quick Reference

**Components with most variants:**
1. Button: 48 combinations (6 variants × 8 sizes)
2. Toast: 30 combinations (5 types × 6 positions)
3. Badge: 24 combinations (8 variants × 3 sizes)
4. Toggle: 6 combinations (2 variants × 3 sizes)
5. Alert: 5 variants
6. Input & Textarea: 3 sizes each
7. Select: 3 sizes

**Components with special positioning:**
- Sheet, Tooltip, Popover, Toast all support positioning variants

