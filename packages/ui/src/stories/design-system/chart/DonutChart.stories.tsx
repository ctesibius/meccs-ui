import type { Meta, StoryObj } from '@storybook/react';
import { DonutChart } from '@/components/ui/donut-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { mockDonutChartData, mockDonutChartConfig } from '@/stories/mockdata';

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
    designTokens: {
      colors: ['--chart-1', '--chart-2', '--chart-3', '--background', '--foreground', '--border'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/donut-chart.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ChartContainer config={mockDonutChartConfig} className="h-[300px] w-full">
      <DonutChart data={mockDonutChartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <ChartContainer config={mockDonutChartConfig} className="h-[300px] w-full">
      <DonutChart data={mockDonutChartData} showLabels>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

export const CustomInnerRadius: Story = {
  render: () => (
    <ChartContainer config={mockDonutChartConfig} className="h-[300px] w-full">
      <DonutChart data={mockDonutChartData} innerRadius={60}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </DonutChart>
    </ChartContainer>
  ),
};

