import type { Meta, StoryObj } from '@storybook/react';
import { AreaChart, AreaChartConfig } from '@/components/ui/area-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const meta = {
  title: 'Design System/Chart/AreaChart',
  component: AreaChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An area chart component for displaying data trends over time.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AreaChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const chartData = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 273, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
];

const chartConfig: AreaChartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--chart-1))',
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--chart-2))',
  },
};

export const Default: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart data={chartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

export const Stacked: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart data={chartData} stack>
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

export const WithGradient: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <AreaChart data={chartData} fill="gradient">
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

