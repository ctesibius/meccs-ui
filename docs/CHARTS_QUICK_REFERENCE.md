# Charts Quick Reference

Quick reference card for MECCS UI chart components in low-code analytics applications.

## Import

```tsx
import { BarChart, LineChart, AreaChart, DonutChart, BarList } from '@meccs-ui/core';
```

## Data Format

```tsx
const data = [
  { date: '2024-01', revenue: 1000, costs: 500 },
  { date: '2024-02', revenue: 1200, costs: 600 },
];
```

## BarChart - Compare Categories

```tsx
<BarChart
  data={data}
  index="date"              // X-axis field
  categories={['revenue']}  // Series to plot
  stack={false}             // Stack bars
  layout="vertical"         // or "horizontal"
/>
```

**Use for**: Sales comparison, category rankings, discrete comparisons

---

## LineChart - Show Trends

```tsx
<LineChart
  data={data}
  index="date"
  categories={['revenue', 'costs']}
  connectNulls={true}       // Connect across missing data
  startEndOnly={false}      // Show all ticks or just start/end
/>
```

**Use for**: Revenue trends, growth metrics, time-series data

---

## AreaChart - Cumulative Data

```tsx
<AreaChart
  data={data}
  index="date"
  categories={['revenue', 'costs']}
  stack={true}              // Stack areas
/>
```

**Use for**: Cumulative growth, stacked metrics, volume visualization

---

## DonutChart - Proportions

```tsx
<DonutChart
  data={statusData}
  category="status"         // Category field
  value="count"             // Value field
  variant="donut"           // or "pie"
  showLabel={true}
  label="Total"
/>
```

**Use for**: Market share, status distribution, percentage breakdown

---

## BarList - Ranked Lists

```tsx
<BarList
  data={[
    { name: 'Product A', value: 450 },
    { name: 'Product B', value: 320 },
  ]}
  sortOrder="descending"    // or "ascending" | "none"
  showPercentage={true}
/>
```

**Use for**: Top products, leaderboards, simple rankings

---

## Common Props

| Prop | Type | Usage |
|------|------|-------|
| `valueFormatter` | `(v: number) => string` | Format tooltip values |
| `colors` | `string[]` | Custom colors: `['primary', 'success']` |
| `showTooltip` | `boolean` | Show hover tooltips (default: `true`) |
| `showLegend` | `boolean` | Show legend (default: `true`) |
| `onValueChange` | `(event) => void` | Click handler |

---

## Color Tokens

```
'primary' | 'success' | 'warning' | 'destructive'
'blue' | 'cyan' | 'green' | 'yellow' | 'orange' | 'red' | 'pink' | 'purple'
```

Or custom: `'oklch(0.6 0.2 240)'` or `'#ff6b6b'`

**Note**: Colors automatically adapt to light/dark theme!

---

## Common Patterns

### Sales Dashboard
```tsx
<LineChart data={salesData} index="month" categories={['revenue']} />
<BarChart data={products} index="product" categories={['sales']} />
<DonutChart data={channels} category="channel" value="sales" />
```

### User Analytics
```tsx
<AreaChart data={userData} index="date" categories={['new', 'returning']} stack />
<BarList data={topCountries} sortOrder="descending" showPercentage />
```

### Profitability
```tsx
<BarChart 
  data={financial} 
  index="month" 
  categories={['revenue', 'costs', 'profit']}
  colors={['success', 'destructive', 'primary']}
/>
```

---

## Value Formatters

```tsx
// Currency
valueFormatter={(v) => `$${v.toLocaleString()}`}

// Percentage
valueFormatter={(v) => `${v.toFixed(1)}%`}

// Abbreviated
valueFormatter={(v) => `${(v / 1000).toFixed(1)}k`}

// Number
valueFormatter={(v) => v.toLocaleString()}
```

---

## Tips

✅ **Memoize data transformations**
```tsx
const chartData = useMemo(() => transform(rawData), [rawData]);
```

✅ **Use consistent colors** across related charts

✅ **Set explicit heights** for better layout
```tsx
<div className="h-80">
  <BarChart data={data} index="month" categories={['sales']} />
</div>
```

✅ **Handle empty states**
```tsx
{data.length === 0 ? <EmptyState /> : <BarChart data={data} />}
```

---

**Full Documentation**: See [CHARTS_GUIDE.md](./CHARTS_GUIDE.md) for detailed examples and patterns.

