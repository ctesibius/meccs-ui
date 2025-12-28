import type { Meta, StoryObj } from '@storybook/react';
import { DonutChart, DonutChartConfig } from '@/components/ui/donut-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const meta = {
  title: 'Design System/Chart/DonutChart',
  component: DonutChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A donut chart component for displaying proportional data.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const chartData = [
  { name: 'Desktop', value: 186, fill: 'hsl(var(--chart-1))' },
  { name: 'Mobile', value: 80, fill: 'hsl(var(--chart-2))' },
  { name: 'Tablet', value: 50, fill: 'hsl(var(--chart-3))' },
];

const chartConfig: DonutChartConfig = {
  value: {
    label: 'Value',
  },
};

export const Default: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <DonutChart data={chartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <DonutChart data={chartData} showLabels>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

export const CustomInnerRadius: Story = {
  render: () => (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <DonutChart data={chartData} innerRadius={60}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

