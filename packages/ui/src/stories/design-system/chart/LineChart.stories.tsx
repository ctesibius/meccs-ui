import type { Meta, StoryObj } from '@storybook/react';
import { LineChart } from '@/components/ui/line-chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { mockLineChartData, mockLineChartConfig } from '@/stories/mockdata';

const meta = {
  title: 'Design System/Chart/LineChart',
  component: LineChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A line chart component for displaying data trends over time.',
      },
    },
    designTokens: {
      colors: ['--chart-1', '--chart-2', '--background', '--foreground', '--border'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/line-chart.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ChartContainer config={mockLineChartConfig} className="h-[300px] w-full">
      <LineChart data={mockLineChartData}>
        <ChartTooltip content={<ChartTooltipContent />} />
      </LineChart>
    </ChartContainer>
  ),
};

export const WithDots: Story = {
  render: () => (
    <ChartContainer config={mockLineChartConfig} className="h-[300px] w-full">
      <LineChart data={mockLineChartData} showDots>
        <ChartTooltip content={<ChartTooltipContent />} />
      </LineChart>
    </ChartContainer>
  ),
};

export const Curved: Story = {
  render: () => (
    <ChartContainer config={mockLineChartConfig} className="h-[300px] w-full">
      <LineChart data={mockLineChartData} curve="natural">
        <ChartTooltip content={<ChartTooltipContent />} />
      </LineChart>
    </ChartContainer>
  ),
};

