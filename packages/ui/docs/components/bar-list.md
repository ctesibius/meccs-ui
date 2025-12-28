# BarList

## Description

A horizontal bar list component for displaying data as horizontal bars with labels and values.

## Visual Design

- Horizontal bars
- Labels and values
- Percentage indicators
- Color coding

## Use Cases

- Top items lists
- Ranking displays
- Progress indicators
- Comparison lists

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| data | `BarListData[]` | - | **Required** - Bar data |
| color | `string` | - | Bar color |
| showValue | `boolean` | `true` | Show value text |

### BarListData

```typescript
interface BarListData {
  name: string;
  value: number;
  icon?: React.ReactNode;
}
```

### Exported Components

- `BarList` - Bar list component

## Examples

### Basic BarList

```typescript
import { BarList } from '@ctesibius/meccs-ui';

const data = [
  { name: "Item 1", value: 100 },
  { name: "Item 2", value: 80 },
  { name: "Item 3", value: 60 },
];

<BarList data={data} />
```

## Accessibility

- Semantic structure
- Screen reader support
- Color contrast

## Related Components

- **BarChart** - For bar charts
- **Progress** - For progress bars

## Implementation Details

- Horizontal bar rendering
- Percentage calculation
- Color theming

