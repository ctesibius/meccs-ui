# DonutChart

## Description

A donut chart component built on Recharts. Displays data as a circular donut with a hole in the center.

## Visual Design

- Circular donut
- Center hole
- Multiple segments
- Tooltips and legends

## Use Cases

- Proportion visualization
- Pie chart alternative
- Distribution display
- Percentage breakdowns

## API

### Props

Extends Recharts PieChart props with donut configuration.

### Exported Components

- `DonutChart` - Donut chart component (from recharts)

## Examples

### Basic DonutChart

```typescript
import { ChartContainer } from '@ctesibius/meccs-ui';
import { PieChart, Pie, Cell } from 'recharts';

<ChartContainer config={config}>
  <PieChart>
    <Pie data={data} innerRadius={60} outerRadius={80}>
      {data.map((entry, index) => (
        <Cell key={index} />
      ))}
    </Pie>
  </PieChart>
</ChartContainer>
```

## Accessibility

- ARIA labels
- Color contrast
- Screen reader support

## Related Components

- **BarChart** - For bar charts
- **AreaChart** - For area charts

## Implementation Details

- Built on Recharts PieChart
- Inner radius for donut effect
- Theme integration

