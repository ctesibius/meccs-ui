# Search

## Description

A search input component with clear button and expandable variant. Includes search icon and clear functionality.

## Visual Design

- Search icon
- Clear button (optional)
- Expandable variant
- Input styling

## Use Cases

- Search bars
- Filter inputs
- Expandable search
- Global search

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| showClearButton | `boolean` | `true` | Show clear button |
| onClear | `() => void` | - | Clear callback |
| searchIcon | `React.ReactNode` | - | Custom search icon |
| variant | `"default" \| "expandable"` | `"default"` | Variant type |
| expanded | `boolean` | - | Controlled expanded state |
| onExpandedChange | `(expanded: boolean) => void` | - | Expanded state callback |
| defaultExpanded | `boolean` | `false` | Default expanded state |
| ...props | `InputHTMLAttributes` | - | Standard input props |

### Exported Components

- `Search` - Search input component

## Examples

### Basic Search

```typescript
import { Search } from '@ctesibius/meccs-ui';

<Search placeholder="Search..." />
```

### Expandable

```typescript
<Search variant="expandable" defaultExpanded={false} />
```

### With Clear

```typescript
<Search 
  value={query} 
  onChange={(e) => setQuery(e.target.value)}
  onClear={() => setQuery("")}
/>
```

## Accessibility

- Proper input semantics
- Clear button aria-label
- Keyboard navigation

## Related Components

- **Input** - Base input component
- **Command** - For command palette search

## Implementation Details

- Clear button logic
- Expandable animation
- Icon positioning

