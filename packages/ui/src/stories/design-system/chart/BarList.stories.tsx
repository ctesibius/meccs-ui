import type { Meta, StoryObj } from '@storybook/react';
import { BarList } from '@/components/ui/bar-list';
import {
  mockBarListData,
  mockBarListDataWithPercentage,
  mockBarListDataSorted,
  mockBarListDataWithFormatter,
} from '@/stories/mockdata';

const meta = {
  title: 'Design System/Chart/BarList',
  component: BarList,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A bar list component for displaying data as horizontal bars with values.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--muted', '--muted-foreground', '--primary'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/bar-list.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BarList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <BarList data={mockBarListData} />,
};

export const WithPercentage: Story = {
  render: () => <BarList data={mockBarListDataWithPercentage} showPercentage />,
};

export const Sorted: Story = {
  render: () => <BarList data={mockBarListDataSorted} sortOrder="ascending" />,
};

export const WithFormatter: Story = {
  render: () => <BarList data={mockBarListDataWithFormatter} valueFormatter={(value) => value.toLocaleString()} />,
};

