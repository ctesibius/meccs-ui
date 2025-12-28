# AreaChart

## Description

An area chart component built on Recharts. Displays data as filled areas under lines.

## Visual Design

- Filled area under line
- Gradient fills
- Multiple series support
- Tooltips and legends

## Use Cases

- Time series data
- Trend visualization
- Cumulative data
- Area comparisons

## API

### Props

Extends Recharts AreaChart props.

### Exported Components

- `AreaChart` - Area chart component (from recharts)

## Examples

### Basic AreaChart

```typescript
import { ChartContainer } from '@ctesibius/meccs-ui';
import { AreaChart, Area, XAxis, YAxis } from 'recharts';

<ChartContainer config={config}>
  <AreaChart data={data}>
    <Area dataKey="value" />
    <XAxis dataKey="name" />
    <YAxis />
  </AreaChart>
</ChartContainer>
```

## Accessibility

- ARIA labels
- Color contrast
- Screen reader support

## Related Components

- **LineChart** - For line charts
- **BarChart** - For bar charts

## Implementation Details

- Built on Recharts AreaChart
- Theme integration
- Responsive design

