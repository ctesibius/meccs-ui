# TableOfContents

## Description

A table of contents component with automatic heading detection, scroll spy, and multiple visual variants.

## Visual Design

- **Variants**: `default`, `circuit`, `progress`
- Auto-detection of headings
- Scroll spy for active section
- Tree structure with indentation
- Click to scroll

## Use Cases

- Documentation pages
- Long articles
- Section navigation
- Content outlines

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | `TOCItem[]` | - | Manual TOC items |
| autoDetect | `boolean` | - | Auto-detect headings |
| headingSelector | `string` | - | CSS selector for headings |
| activeId | `string` | - | Controlled active section |
| onActiveChange | `(id: string \| null) => void` | - | Active change callback |
| scrollOffset | `number` | - | Scroll offset for fixed headers |
| smoothScroll | `boolean` | - | Enable smooth scrolling |
| enableScrollSpy | `boolean` | - | Enable scroll spy |
| title | `string` | - | TOC title |
| variant | `"default" \| "circuit" \| "progress"` | `"default"` | Visual variant |

### TOCItem

```typescript
interface TOCItem {
  id: string;
  label: string;
  level: number;
  children?: TOCItem[];
}
```

### Exported Components

- `TableOfContents` - TOC container
- `TableOfContentsList` - TOC list
- `TableOfContentsItem` - TOC item

## Examples

### Auto-Detect

```typescript
import { TableOfContents } from '@ctesibius/meccs-ui';

<TableOfContents 
  autoDetect 
  headingSelector="h2, h3" 
  enableScrollSpy
/>
```

### Manual Items

```typescript
<TableOfContents 
  items={[
    { id: "section1", label: "Section 1", level: 1 },
    { id: "section2", label: "Section 2", level: 1 },
  ]}
/>
```

## Accessibility

- Semantic navigation
- Keyboard navigation
- Screen reader support

## Related Components

- **Accordion** - For collapsible sections
- **NavigationMenu** - For main navigation

## Implementation Details

- Heading detection from DOM
- Scroll spy integration
- Tree structure building

