# Charts Guide for Low-Code Data Analytics

Complete guide to using MECCS UI chart components for building low-code data analytics applications.

## Table of Contents

- [Overview](#overview)
- [Available Chart Components](#available-chart-components)
- [Getting Started](#getting-started)
- [Data Structure](#data-structure)
- [Color System](#color-system)
- [Chart Types & Use Cases](#chart-types--use-cases)
- [Common Analytics Patterns](#common-analytics-patterns)
- [Interactive Features](#interactive-features)
- [Best Practices](#best-practices)
- [Performance Considerations](#performance-considerations)

---

## Overview

MECCS UI provides a comprehensive set of chart components built on Recharts, designed for low-code data analytics applications. All charts feature:

- **Automatic Theme Adaptation**: Colors automatically adjust for light/dark themes
- **Responsive Design**: Built-in responsive containers that adapt to container size
- **Interactive Tooltips**: Rich hover tooltips with customizable formatters
- **Click Handlers**: Built-in event handlers for user interactions
- **Accessibility**: ARIA labels and keyboard navigation support
- **Type-Safe**: Full TypeScript support with IntelliSense

---

## Available Chart Components

| Component | Use Case | Best For |
|-----------|----------|----------|
| `BarChart` | Compare categories | Sales by region, user signups by month, category comparisons |
| `LineChart` | Show trends over time | Revenue over time, user growth, metric trends |
| `AreaChart` | Show cumulative data | Cumulative revenue, stacked metrics, volume over time |
| `DonutChart` / `PieChart` | Show proportions | Market share, category distribution, status breakdown |
| `BarList` | Ranked lists | Top products, popular pages, leaderboards |

---

## Getting Started

### Installation

```bash
npm install @meccs-ui/core recharts
```

### Basic Setup

```tsx
import { BarChart, LineChart, DonutChart, AreaChart, BarList } from '@meccs-ui/core';
import '@meccs-ui/core/styles'; // Import styles
```

### Minimum Example

```tsx
import { BarChart } from '@meccs-ui/core';

function SalesDashboard() {
  const data = [
    { month: 'Jan', sales: 4000, leads: 2400 },
    { month: 'Feb', sales: 3000, leads: 1398 },
    { month: 'Mar', sales: 2000, leads: 9800 },
  ];

  return (
    <BarChart
      data={data}
      index="month"
      categories={['sales', 'leads']}
    />
  );
}
```

---

## Data Structure

All charts expect data in a **flat object array format** where:

- Each object represents one data point
- The `index` prop specifies which field to use as the x-axis/index
- The `categories` prop specifies which fields represent the series to plot

### Example Data Structure

```tsx
// Time-series data
const revenueData = [
  { date: '2024-01-01', revenue: 45000, costs: 20000, profit: 25000 },
  { date: '2024-02-01', revenue: 52000, costs: 22000, profit: 30000 },
  { date: '2024-03-01', revenue: 48000, costs: 21000, profit: 27000 },
];

// Category data
const categoryData = [
  { product: 'Widget A', sales: 1200, returns: 50 },
  { product: 'Widget B', sales: 1900, returns: 30 },
  { product: 'Widget C', sales: 800, returns: 20 },
];

// Proportion data (for Donut/Pie charts)
const statusData = [
  { status: 'Active', count: 450 },
  { status: 'Pending', count: 120 },
  { status: 'Inactive', count: 30 },
];
```

### Common Data Transformations

#### Grouping and Aggregating

```tsx
// Transform API response into chart format
function transformApiData(rawData: ApiResponse[]) {
  return rawData.map(item => ({
    date: formatDate(item.timestamp),
    users: item.userCount,
    sessions: item.sessionCount,
    pageviews: item.pageViewCount,
  }));
}
```

#### Pivoting Data

```tsx
// Transform from long format to wide format
function pivotData(longFormat: { date: string; metric: string; value: number }[]) {
  const grouped = groupBy(longFormat, 'date');
  return Object.entries(grouped).map(([date, items]) => {
    const pivoted: Record<string, any> = { date };
    items.forEach(item => {
      pivoted[item.metric] = item.value;
    });
    return pivoted;
  });
}
```

---

## Color System

### Automatic Color Generation

Charts automatically generate theme-aware colors when `colors` prop is not provided:

```tsx
// Automatic colors - adapts to light/dark theme
<BarChart
  data={data}
  index="month"
  categories={['sales', 'leads', 'conversions']}
  // colors prop omitted - uses automatic palette
/>
```

### Using Predefined Colors

```tsx
import { BarChart } from '@meccs-ui/core';

const colors = ['primary', 'success', 'warning', 'destructive'];

<BarChart
  data={data}
  index="month"
  categories={['sales', 'leads', 'conversions', 'refunds']}
  colors={colors}
/>
```

### Available Color Tokens

| Token | Description |
|-------|-------------|
| `primary` | Brand primary color (theme-aware) |
| `success` | Success/green color |
| `warning` | Warning/yellow color |
| `destructive` | Error/red color |
| `blue`, `cyan`, `green`, `yellow`, `orange`, `red`, `pink`, `purple`, `indigo` | Standard colors |
| Custom OKLCH/HSL | Any valid color string |

### Theme-Aware Colors

Colors automatically adapt when switching between light/dark themes:

```tsx
// Colors will be brighter in dark mode, darker in light mode
<LineChart
  data={timeSeriesData}
  index="date"
  categories={['revenue']}
  colors={['primary']} // Automatically adjusts for theme
/>
```

### Custom Color Override

```tsx
// Use specific colors for specific categories
const colors = [
  'oklch(0.6 0.2 240)', // Custom blue
  'oklch(0.55 0.18 145)', // Custom green
  '#ff6b6b', // Hex color
];
```

---

## Chart Types & Use Cases

### BarChart

**Best for**: Comparing values across categories, showing discrete data points

```tsx
<BarChart
  data={salesData}
  index="product"
  categories={['q1', 'q2', 'q3', 'q4']}
  valueFormatter={(value) => `$${value.toLocaleString()}`}
  showLegend={true}
  showTooltip={true}
  layout="vertical" // or "horizontal"
  stack={false} // Set to true for stacked bars
/>
```

**Props**:
- `stack?: boolean` - Stack bars on top of each other
- `layout?: "vertical" | "horizontal"` - Bar orientation
- `yAxisWidth?: number` - Width of Y-axis (default: 56)

**Use Cases**:
- Sales by product/region
- Revenue comparison
- Performance metrics by category
- Stacked revenue vs costs

### LineChart

**Best for**: Showing trends, changes over time, continuous data

```tsx
<LineChart
  data={timeSeriesData}
  index="date"
  categories={['revenue', 'costs', 'profit']}
  valueFormatter={(value) => `$${value.toLocaleString()}`}
  showLegend={true}
  connectNulls={true} // Connect lines across missing data
  startEndOnly={false} // Show all ticks or just start/end
/>
```

**Props**:
- `connectNulls?: boolean` - Connect lines across null/undefined values
- `startEndOnly?: boolean` - Show only first and last tick labels
- `tickGap?: number` - Minimum gap between ticks
- `intervalType?: "preserveStartEnd" | "equidistantPreserveStart"` - Tick interval strategy

**Use Cases**:
- Revenue trends
- User growth over time
- Metric monitoring dashboards
- Multi-series time comparisons

### AreaChart

**Best for**: Showing cumulative data, volume under curves, stacked trends

```tsx
<AreaChart
  data={cumulativeData}
  index="month"
  categories={['newUsers', 'returningUsers']}
  valueFormatter={(value) => value.toLocaleString()}
  showLegend={true}
  stack={true} // Stack areas on top of each other
/>
```

**Props**: Same as LineChart

**Use Cases**:
- Cumulative user growth
- Stacked revenue streams
- Volume under curves
- Funnel visualization

### DonutChart / PieChart

**Best for**: Showing proportions, percentages, category distribution

```tsx
<DonutChart
  data={statusData}
  category="status"
  value="count"
  variant="donut" // or "pie"
  valueFormatter={(value) => `${value} users`}
  showLabel={true}
  label="Total Users"
/>
```

**Props**:
- `variant?: "donut" | "pie"` - Chart style
- `showLabel?: boolean` - Show center label
- `label?: string` - Center label text
- `innerRadius?: number` - Donut inner radius (default: 75 for donut)

**Use Cases**:
- Market share breakdown
- Status distribution
- Category proportions
- Survey results

### BarList

**Best for**: Ranked lists, top N items, simple comparisons

```tsx
<BarList
  data={[
    { name: 'Product A', value: 450 },
    { name: 'Product B', value: 320 },
    { name: 'Product C', value: 280 },
  ]}
  valueFormatter={(value) => `$${value}`}
  sortOrder="descending" // or "ascending" | "none"
  showPercentage={true}
/>
```

**Props**:
- `sortOrder?: "ascending" | "descending" | "none"` - Sort order
- `showPercentage?: boolean` - Show percentage of total
- `showAnimation?: boolean` - Animate bars on mount
- `color?: ChartColorToken` - Single color for all bars

**Use Cases**:
- Top products
- Popular pages
- Leaderboards
- Simple rankings

---

## Common Analytics Patterns

### Pattern 1: Sales Dashboard

```tsx
function SalesDashboard({ salesData }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Revenue Trend */}
      <LineChart
        data={salesData}
        index="month"
        categories={['revenue']}
        valueFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
        showLegend={false}
        xAxisLabel="Month"
        yAxisLabel="Revenue ($)"
      />
      
      {/* Top Products */}
      <BarChart
        data={topProducts}
        index="product"
        categories={['sales']}
        valueFormatter={(v) => `$${v.toLocaleString()}`}
        layout="horizontal"
      />
      
      {/* Sales by Channel */}
      <DonutChart
        data={channelData}
        category="channel"
        value="sales"
        showLabel={true}
        label="Total Sales"
      />
    </div>
  );
}
```

### Pattern 2: User Analytics

```tsx
function UserAnalytics({ userData }) {
  return (
    <div className="space-y-6">
      {/* User Growth */}
      <AreaChart
        data={userData}
        index="date"
        categories={['newUsers', 'returningUsers']}
        valueFormatter={(v) => v.toLocaleString()}
        stack={true}
        showLegend={true}
      />
      
      {/* Top Countries */}
      <BarList
        data={topCountries}
        valueFormatter={(v) => `${v.toLocaleString()} users`}
        sortOrder="descending"
        showPercentage={true}
      />
    </div>
  );
}
```

### Pattern 3: Revenue vs Costs

```tsx
function ProfitabilityChart({ financialData }) {
  return (
    <BarChart
      data={financialData}
      index="month"
      categories={['revenue', 'costs', 'profit']}
      valueFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
      stack={false}
      colors={['success', 'destructive', 'primary']}
      showLegend={true}
      yAxisLabel="Amount ($)"
    />
  );
}
```

### Pattern 4: Multi-Metric Dashboard

```tsx
function MetricsDashboard({ metrics }) {
  const metricCards = [
    { title: 'Revenue', data: metrics.revenue, color: 'primary' },
    { title: 'Users', data: metrics.users, color: 'success' },
    { title: 'Sessions', data: metrics.sessions, color: 'warning' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {metricCards.map(({ title, data, color }) => (
        <Card key={title}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChart
              data={data}
              index="date"
              categories={['value']}
              colors={[color]}
              showLegend={false}
              showXAxis={false}
              showYAxis={false}
              showGridLines={false}
              showTooltip={true}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

---

## Interactive Features

### Click Handlers

All charts support click handlers for user interactions:

```tsx
<BarChart
  data={data}
  index="month"
  categories={['sales']}
  onValueChange={(event) => {
    if (event) {
      console.log('Clicked:', event.categoryClicked);
      // Navigate to detail page
      router.push(`/sales/${event.categoryClicked}`);
    }
  }}
/>
```

### Custom Tooltips

```tsx
// Tooltips automatically format based on valueFormatter
<LineChart
  data={data}
  index="date"
  categories={['revenue']}
  valueFormatter={(value) => 
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }
/>
```

### Conditional Interactions

```tsx
const isInteractive = !isMobile;

<DonutChart
  data={statusData}
  category="status"
  value="count"
  onValueChange={isInteractive ? handleClick : undefined}
/>
```

---

## Best Practices

### 1. Data Preparation

**✅ Do:**
```tsx
// Prepare data before rendering
const chartData = useMemo(() => {
  return rawData
    .filter(item => item.date >= startDate)
    .map(item => ({
      date: formatDate(item.date),
      value: item.value || 0,
    }));
}, [rawData, startDate]);
```

**❌ Don't:**
```tsx
// Don't transform data during render
<BarChart
  data={rawData.filter(...).map(...)} // This runs every render
/>
```

### 2. Value Formatting

**✅ Do:**
```tsx
const formatters = {
  currency: (v: number) => `$${v.toLocaleString()}`,
  percentage: (v: number) => `${v.toFixed(1)}%`,
  number: (v: number) => v.toLocaleString(),
};

<BarChart
  valueFormatter={formatters.currency}
/>
```

### 3. Color Consistency

**✅ Do:**
```tsx
// Use consistent colors across related charts
const colorMap = {
  revenue: 'success',
  costs: 'destructive',
  profit: 'primary',
};

<BarChart colors={[colorMap.revenue, colorMap.costs]} />
<LineChart colors={[colorMap.profit]} />
```

### 4. Responsive Design

**✅ Do:**
```tsx
// Charts are responsive by default, but adjust props for mobile
<BarChart
  showLegend={!isMobile}
  yAxisWidth={isMobile ? 40 : 56}
/>
```

### 5. Loading States

```tsx
{isLoading ? (
  <div className="h-80 flex items-center justify-center">
    <Spinner />
  </div>
) : (
  <BarChart data={data} index="month" categories={['sales']} />
)}
```

### 6. Empty States

```tsx
{data.length === 0 ? (
  <EmptyState message="No data available" />
) : (
  <BarChart data={data} index="month" categories={['sales']} />
)}
```

---

## Performance Considerations

### 1. Large Datasets

For datasets with 1000+ points, consider aggregation:

```tsx
// Aggregate hourly data into daily for better performance
const aggregatedData = useMemo(() => {
  const daily = groupBy(largeDataset, item => format(item.date, 'yyyy-MM-dd'));
  return Object.entries(daily).map(([date, items]) => ({
    date,
    value: items.reduce((sum, item) => sum + item.value, 0) / items.length,
  }));
}, [largeDataset]);
```

### 2. Memoization

```tsx
const chartData = useMemo(() => transformData(rawData), [rawData]);
const categories = useMemo(() => ['sales', 'leads'], []);

<BarChart
  data={chartData}
  categories={categories}
  index="month"
/>
```

### 3. Conditional Rendering

```tsx
// Only render charts when visible (e.g., in tabs)
{activeTab === 'analytics' && (
  <BarChart data={data} index="month" categories={['sales']} />
)}
```

### 4. Chart Container Size

```tsx
// Set explicit height for better performance
<div className="h-80">
  <BarChart data={data} index="month" categories={['sales']} />
</div>
```

---

## Advanced Usage

### Custom Chart Configuration

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@meccs-ui/core';

<ChartContainer config={{
  sales: {
    label: "Sales",
    color: "hsl(var(--primary))",
  },
}}>
  <LineChart data={data} index="date" categories={['sales']} />
</ChartContainer>
```

### Dynamic Categories

```tsx
function DynamicChart({ selectedMetrics }) {
  return (
    <BarChart
      data={data}
      index="month"
      categories={selectedMetrics} // Dynamically change categories
    />
  );
}
```

### Theme-Aware Custom Colors

```tsx
import { useTheme } from '@meccs-ui/core';

function ThemedChart({ data }) {
  const theme = useTheme();
  const colors = theme === 'dark' 
    ? ['oklch(0.7 0.2 240)', 'oklch(0.65 0.18 145)']
    : ['oklch(0.5 0.2 240)', 'oklch(0.45 0.18 145)'];
  
  return (
    <LineChart
      data={data}
      index="date"
      categories={['revenue', 'profit']}
      colors={colors}
    />
  );
}
```

---

## Troubleshooting

### Chart Not Rendering

**Issue**: Chart shows blank space
- **Solution**: Check that `data` array is not empty
- **Solution**: Verify `index` prop matches a field in your data
- **Solution**: Ensure `categories` prop contains valid field names

### Colors Not Appearing

**Issue**: Chart renders but colors are wrong
- **Solution**: Colors auto-adapt to theme - switch theme to verify
- **Solution**: Check that color tokens are valid CSS values
- **Solution**: For custom colors, use OKLCH or hex format

### Performance Issues

**Issue**: Chart is slow with large datasets
- **Solution**: Aggregate data before passing to chart
- **Solution**: Use `startEndOnly` for time-series with many points
- **Solution**: Memoize transformed data

### Missing Tooltips

**Issue**: Tooltips don't show on hover
- **Solution**: Ensure `showTooltip={true}` (default)
- **Solution**: Check that data values are numbers, not strings

---

## API Reference

### Common Props (All Charts)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `Record<string, any>[]` | `[]` | Chart data array |
| `valueFormatter` | `(value: number) => string` | `(v) => v.toString()` | Format tooltip values |
| `showTooltip` | `boolean` | `true` | Show hover tooltips |
| `showLegend` | `boolean` | `true` | Show legend |
| `onValueChange` | `(event) => void` | `undefined` | Click handler |
| `colors` | `ChartColorToken[]` | `auto` | Color array |
| `className` | `string` | `undefined` | Custom CSS classes |

### BarChart Specific

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `index` | `string` | **required** | Field name for x-axis |
| `categories` | `string[]` | **required** | Field names for series |
| `stack` | `boolean` | `false` | Stack bars |
| `layout` | `"vertical" \| "horizontal"` | `"vertical"` | Bar orientation |

### LineChart / AreaChart Specific

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `index` | `string` | **required** | Field name for x-axis |
| `categories` | `string[]` | **required** | Field names for series |
| `connectNulls` | `boolean` | `false` | Connect across nulls |
| `startEndOnly` | `boolean` | `false` | Show only start/end ticks |

### DonutChart Specific

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `category` | `string` | **required** | Field name for category |
| `value` | `string` | **required** | Field name for value |
| `variant` | `"donut" \| "pie"` | `"donut"` | Chart style |
| `showLabel` | `boolean` | `false` | Show center label |
| `label` | `string` | `undefined` | Center label text |

---

## Examples Repository

For more examples, check the demo app at `packages/demo/src/components/showcase/`:

- `ChartShowcase.tsx` - All chart types with examples
- Integration examples in `pages/Components.tsx`

---

## Need Help?

- Check the [Component Documentation](../../packages/ui/src/components/ui/)
- Review the [Design System Guide](./UI_RULES.md)
- Explore the [Demo App](../../packages/demo/)

