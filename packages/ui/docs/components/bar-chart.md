# BarChart

## Description

A bar chart component built on Recharts. Displays data as horizontal or vertical bars.

## Visual Design

- Bar visualization
- Horizontal or vertical
- Multiple series
- Tooltips and legends

## Use Cases

- Category comparisons
- Ranking data
- Distribution visualization
- Bar comparisons

## API

### Props

Extends Recharts BarChart props.

### Exported Components

- `BarChart` - Bar chart component (from recharts)

## Examples

### Basic BarChart

```typescript
import { ChartContainer } from '@ctesibius/meccs-ui';
import { BarChart, Bar, XAxis, YAxis } from 'recharts';

<ChartContainer config={config}>
  <BarChart data={data}>
    <Bar dataKey="value" />
    <XAxis dataKey="name" />
    <YAxis />
  </BarChart>
</ChartContainer>
```

## Accessibility

- ARIA labels
- Color contrast
- Screen reader support

## Related Components

- **AreaChart** - For area charts
- **LineChart** - For line charts

## Implementation Details

- Built on Recharts BarChart
- Theme integration
- Responsive design

