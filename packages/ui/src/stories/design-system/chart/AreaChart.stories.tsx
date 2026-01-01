import type { Meta, StoryObj } from '@storybook/react';
import { AreaChart } from '@/components/ui/area-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { mockAreaChartData, mockAreaChartConfig } from '@/stories/mockdata';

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
    designTokens: {
      colors: ['--chart-1', '--chart-2', '--background', '--foreground', '--border'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/area-chart.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof AreaChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ChartContainer config={mockAreaChartConfig} className="h-[300px] w-full">
      <AreaChart data={mockAreaChartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

export const Stacked: Story = {
  render: () => (
    <ChartContainer config={mockAreaChartConfig} className="h-[300px] w-full">
      <AreaChart data={mockAreaChartData} stack>
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

export const WithGradient: Story = {
  render: () => (
    <ChartContainer config={mockAreaChartConfig} className="h-[300px] w-full">
      <AreaChart data={mockAreaChartData} fill="gradient">
        <ChartTooltip content={<ChartTooltipContent />} />
      </AreaChart>
    </ChartContainer>
  ),
};

