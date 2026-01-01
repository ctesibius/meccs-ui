import type { Meta, StoryObj } from '@storybook/react';
import { BarChart } from '@/components/ui/bar-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { mockBarChartData, mockBarChartConfig } from '@/stories/mockdata';

const meta = {
  title: 'Design System/Chart/BarChart',
  component: BarChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A bar chart component for comparing categorical data.',
      },
    },
    designTokens: {
      colors: ['--chart-1', '--chart-2', '--background', '--foreground', '--border'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/bar-chart.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ChartContainer config={mockBarChartConfig} className="h-[300px] w-full">
      <BarChart data={mockBarChartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </BarChart>
    </ChartContainer>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ChartContainer config={mockBarChartConfig} className="h-[300px] w-full">
      <BarChart data={mockBarChartData} layout="horizontal">
        <ChartTooltip content={<ChartTooltipContent />} />
      </BarChart>
    </ChartContainer>
  ),
};

export const Stacked: Story = {
  render: () => (
    <ChartContainer config={mockBarChartConfig} className="h-[300px] w-full">
      <BarChart data={mockBarChartData} stack>
        <ChartTooltip content={<ChartTooltipContent />} />
      </BarChart>
    </ChartContainer>
  ),
};

