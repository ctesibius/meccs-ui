import type { Meta, StoryObj } from '@storybook/react';
import { BarList } from '@/components/ui/bar-list';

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
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BarList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const data = [
      { name: 'React', value: 456 },
      { name: 'Vue', value: 234 },
      { name: 'Angular', value: 189 },
      { name: 'Svelte', value: 123 },
      { name: 'Next.js', value: 98 },
    ];
    return <BarList data={data} />;
  },
};

export const WithPercentage: Story = {
  render: () => {
    const data = [
      { name: 'Desktop', value: 456 },
      { name: 'Mobile', value: 234 },
      { name: 'Tablet', value: 89 },
    ];
    return <BarList data={data} showPercentage />;
  },
};

export const Sorted: Story = {
  render: () => {
    const data = [
      { name: 'Item C', value: 100 },
      { name: 'Item A', value: 300 },
      { name: 'Item B', value: 200 },
    ];
    return <BarList data={data} sortOrder="ascending" />;
  },
};

export const WithFormatter: Story = {
  render: () => {
    const data = [
      { name: 'Views', value: 1234 },
      { name: 'Clicks', value: 567 },
      { name: 'Conversions', value: 89 },
    ];
    return <BarList data={data} valueFormatter={(value) => value.toLocaleString()} />;
  },
};

