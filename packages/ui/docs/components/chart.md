# Chart

## Description

A chart component system built on Recharts. Provides a container and utilities for creating various chart types with theme support.

## Visual Design

- Responsive charts
- Theme-aware colors
- Tooltips
- Legends
- Multiple chart types

## Use Cases

- Data visualization
- Analytics dashboards
- Reports
- Metrics display

## API

### Props

#### ChartContainer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| config | `ChartConfig` | - | **Required** - Chart configuration |
| children | `React.ReactNode` | - | Recharts components |

### ChartConfig

```typescript
type ChartConfig = {
  [key: string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
    color?: string;
    theme?: { light: string; dark: string };
  };
};
```

### Exported Components

- `ChartContainer` - Chart container
- `ChartTooltip` - Tooltip component
- `ChartLegend` - Legend component
- `ChartTooltipContent` - Custom tooltip content

## Examples

### Basic Chart

```typescript
import { ChartContainer } from '@ctesibius/meccs-ui';
import { LineChart, Line } from 'recharts';

const config = {
  sales: {
    label: "Sales",
    color: "hsl(var(--chart-1))",
  },
};

<ChartContainer config={config}>
  <LineChart data={data}>
    <Line dataKey="sales" />
  </LineChart>
</ChartContainer>
```

## Accessibility

- ARIA labels
- Color contrast
- Screen reader support

## Related Components

- **AreaChart** - Area chart component
- **BarChart** - Bar chart component
- **LineChart** - Line chart component

## Implementation Details

- Built on Recharts
- Theme-aware colors
- Responsive container

