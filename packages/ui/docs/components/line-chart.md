# LineChart

## Description

A line chart component built on Recharts. Displays data as connected lines.

## Visual Design

- Line visualization
- Multiple series
- Tooltips and legends
- Smooth curves

## Use Cases

- Time series
- Trend analysis
- Data over time
- Line comparisons

## API

### Props

Extends Recharts LineChart props.

### Exported Components

- `LineChart` - Line chart component (from recharts)

## Examples

### Basic LineChart

```typescript
import { ChartContainer } from '@ctesibius/meccs-ui';
import { LineChart, Line, XAxis, YAxis } from 'recharts';

<ChartContainer config={config}>
  <LineChart data={data}>
    <Line dataKey="value" />
    <XAxis dataKey="name" />
    <YAxis />
  </LineChart>
</ChartContainer>
```

## Accessibility

- ARIA labels
- Color contrast
- Screen reader support

## Related Components

- **AreaChart** - For area charts
- **BarChart** - For bar charts

## Implementation Details

- Built on Recharts LineChart
- Theme integration
- Responsive design

