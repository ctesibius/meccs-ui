# Accordion

## Description

An accordion component for collapsible content sections. Supports single or multiple open items, various variants, and tree-like nested structures.

## Visual Design

- **Variants**: `default`, `ghost`, `contained`, `flat`, `divider`, `tree`
- **Indicator Types**: `chevron`, `plus-minus`
- **Indicator Positions**: `left`, `right`
- Smooth expand/collapse animations
- Tree structure support with indentation

## Use Cases

- FAQ sections
- Collapsible content
- Nested navigation
- Settings panels
- Tree structures

## API

### Props

#### Accordion

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | `"single" \| "multiple"` | `"single"` | Selection mode |
| value | `string \| string[]` | - | Controlled open value(s) |
| defaultValue | `string \| string[]` | - | Uncontrolled default value(s) |
| onValueChange | `(value: string \| string[]) => void` | - | Callback when value changes |
| collapsible | `boolean` | `true` | Allow closing all items |
| variant | `keyof accordionVariants` | `"default"` | Visual variant |
| indicatorType | `"chevron" \| "plus-minus"` | `"chevron"` | Icon type |
| indicatorPosition | `"left" \| "right"` | `"right"` | Icon position |
| showIcon | `boolean` | `false` | Show custom icon |
| multiLayer | `boolean` | `false` | Enable nested layers |

#### AccordionItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Item value |

#### AccordionTrigger

Trigger button for accordion item.

#### AccordionContent

Collapsible content panel.

### Exported Components

- `Accordion` - Root container
- `AccordionItem` - Individual item
- `AccordionTrigger` - Trigger button
- `AccordionContent` - Content panel

## Examples

### Basic Accordion

```typescript
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@ctesibius/meccs-ui';

<Accordion>
  <AccordionItem value="item1">
    <AccordionTrigger>Item 1</AccordionTrigger>
    <AccordionContent>Content 1</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Multiple Open

```typescript
<Accordion type="multiple">
  ...
</Accordion>
```

## Accessibility

- Keyboard navigation
- ARIA attributes
- Focus management
- Screen reader support

## Related Components

- **Collapsible** - For single collapsible sections
- **Tabs** - For tabbed content

## Implementation Details

- Context API for state
- Tree structure with indentation
- Smooth animations

