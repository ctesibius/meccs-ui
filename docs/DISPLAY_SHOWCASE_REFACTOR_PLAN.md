# Display Showcase Refactor Plan

## Overview
Refactor the display components showcase (Card, Badge, Avatar, Progress, Skeleton, Separator) to follow the same organized pattern as `InputShowcase.tsx`.

## Current State

### Issues with Current Implementation
1. **Card showcase** is embedded directly in `Components.tsx` (lines 553-667)
   - Mixed with design system configuration controls
   - No "View Code" buttons for individual sections
   - No code modal functionality
   - Limited organization

2. **Other display components** (Badge, Avatar, Progress, Skeleton) are also embedded in `Components.tsx`
   - No "View Code" functionality
   - Basic organization, missing proper sections and separators
   - No code examples

3. **Separator** component is mentioned in the category but has no showcase

## Target Pattern (Based on InputShowcase.tsx)

### Structure Pattern
```tsx
<div className="space-y-8">
  {/* Two-column layout with separator */}
  <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
    {/* Column 1 */}
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Section Title</h2>
          <Button size="sm" variant="outline" onClick={...}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        {/* Component examples */}
      </div>
      <Separator />
      {/* More sections */}
    </div>
    
    {/* Vertical Separator */}
    <div className="hidden lg:flex items-center justify-center">
      <Separator orientation="vertical" className="h-full" />
    </div>
    
    {/* Column 2 */}
    <div className="space-y-8">
      {/* More sections */}
    </div>
  </div>
  
  {/* Full-width sections */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    {/* Additional sections */}
  </div>
  
  {/* Code Dialog */}
  <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
    {/* Code display with copy functionality */}
  </Dialog>
</div>
```

## Proposed Implementation

### 1. Create `DisplayShowcase.tsx`

**Location:** `packages/demo/src/components/showcase/DisplayShowcase.tsx`

**Components to showcase:**
- Card (with all subcomponents: CardHeader, CardTitle, CardDescription, CardContent, CardFooter)
- Badge (variants and sizes)
- Avatar (sizes and variants)
- Progress (different values and states)
- Skeleton (different loading states)
- Separator (horizontal and vertical)

### 2. Section Organization

#### Column 1 (Left)
- **Card Structure**
  - Basic card with header, content, footer
  - Card with description
  - Card without footer
  
- **Badge Variants**
  - Default, Secondary, Destructive, Outline
  
- **Badge Sizes**
  - Small, Default, Large

#### Column 2 (Right)
- **Card Variations**
  - Card with different padding
  - Card with dashed border
  - Interactive card
  
- **Avatar Sizes**
  - Small (h-8 w-8), Default (h-10 w-10), Medium (h-12 w-12), Large (h-16 w-16)
  - With image and fallback

#### Full-width Sections
- **Progress Bars**
  - Different values (25%, 50%, 75%, 100%)
  - With labels
  
- **Skeleton Loading**
  - Text skeletons
  - Avatar with text skeleton
  - Card skeleton
  
- **Separators**
  - Horizontal separator
  - Vertical separator
  - Separator with text

### 3. Code Examples for Each Section

Each "View Code" button should include:
- Import statements
- Component usage examples
- Relevant props and variants

### 4. Update Components.tsx

**Changes needed:**
1. Import `DisplayShowcase` from showcase components
2. Update `case "card"` to use `<DisplayShowcase />`
3. Update `case "badge"` to route to DisplayShowcase (or handle separately)
4. Update `case "avatar"` to route to DisplayShowcase
5. Update `case "progress"` to route to DisplayShowcase
6. Update `case "skeleton"` to route to DisplayShowcase
7. Add `case "separator"` to route to DisplayShowcase

**Note:** Consider either:
- **Option A:** Single DisplayShowcase component that shows all display components
- **Option B:** Individual showcase components for each (CardShowcase, BadgeShowcase, etc.)

**Recommendation:** Option A - Single DisplayShowcase with sections, similar to how InputShowcase handles multiple input types.

### 5. Features to Implement

- [x] Code modal with copy functionality (same pattern as InputShowcase)
- [x] State management for code modal (useState for open state and current code)
- [x] Proper grid layouts (3-column with separator, 2-column for full-width)
- [x] Separator components between sections
- [x] "View Code" buttons with Code icon
- [x] Toast notifications for copy actions
- [x] Scrollable code area in dialog

### 6. Component-Specific Sections

#### Card Sections
1. **Basic Card Structure**
   ```tsx
   <Card>
     <CardHeader>
       <CardTitle>Title</CardTitle>
       <CardDescription>Description</CardDescription>
     </CardHeader>
     <CardContent>Content</CardContent>
     <CardFooter>Footer</CardFooter>
   </Card>
   ```

2. **Card Variations**
   - Minimal card (no header/footer)
   - Card with action buttons
   - Card with images/avatars

#### Badge Sections
1. **Badge Variants** (Default, Secondary, Destructive, Outline)
2. **Badge Sizes** (Small, Default, Large)
3. **Badge with Icons** (if supported)

#### Avatar Sections
1. **Avatar Sizes** (8, 10, 12, 16)
2. **Avatar States** (With image, fallback only)
3. **Avatar Groups** (if applicable)

#### Progress Sections
1. **Progress Values** (25%, 50%, 75%, 100%)
2. **Progress with Labels**
3. **Progress States** (Loading, Complete)

#### Skeleton Sections
1. **Text Skeletons**
2. **Combined Skeletons** (Avatar + text)
3. **Card Skeletons**

#### Separator Sections
1. **Horizontal Separator**
2. **Vertical Separator**
3. **Separator with Text** (if supported)

## File Structure

```
packages/demo/src/components/showcase/
├── DisplayShowcase.tsx (NEW)
├── InputShowcase.tsx (reference)
├── ButtonShowcase.tsx (reference)
└── ...
```

## Implementation Steps

1. Create `DisplayShowcase.tsx` following InputShowcase pattern
2. Implement all sections with code examples
3. Add code modal functionality
4. Update `Components.tsx` to use DisplayShowcase
5. Remove old inline implementations from Components.tsx
6. Test all "View Code" buttons
7. Verify code examples are accurate and copyable

## Dependencies

All imports from `@meccs-ui/core`:
- Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
- Badge
- Avatar, AvatarImage, AvatarFallback
- Progress
- Skeleton
- Separator
- Button
- Dialog, DialogContent, DialogHeader, DialogTitle
- ScrollArea

From `lucide-react`:
- Code, Copy

From `sonner`:
- toast

## Notes

- Follow the exact same pattern as InputShowcase for consistency
- Ensure all code examples are accurate and tested
- Use proper spacing and separators
- Make sure the code modal works correctly
- Test responsive behavior (grid should stack on mobile)



