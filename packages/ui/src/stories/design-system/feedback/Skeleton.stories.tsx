import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '@/components/ui/skeleton';

const meta = {
  title: 'Design System/Feedback/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A skeleton loading component for displaying placeholder content while data is loading.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px]">
      <Skeleton className="h-4 w-full" />
    </div>
  ),
};

export const Text: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-[90%]" />
      <Skeleton className="h-4 w-[80%]" />
    </div>
  ),
};

export const Avatar: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[150px]" />
      </div>
    </div>
  ),
};

export const Card: Story = {
  render: () => (
    <div className="w-[350px] space-y-3">
      <Skeleton className="h-[200px] w-full rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[80%]" />
      </div>
    </div>
  ),
};

export const Button: Story = {
  render: () => (
    <div className="flex gap-2">
      <Skeleton className="h-10 w-24" />
      <Skeleton className="h-10 w-24" />
      <Skeleton className="h-10 w-24" />
    </div>
  ),
};

export const Table: Story = {
  render: () => (
    <div className="w-full space-y-3">
      <div className="flex gap-4">
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
      </div>
      <div className="flex gap-4">
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
      </div>
      <div className="flex gap-4">
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
        <Skeleton className="h-4 w-[25%]" />
      </div>
    </div>
  ),
};

export const List: Story = {
  render: () => (
    <div className="w-[350px] space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center space-x-4">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        </div>
      ))}
    </div>
  ),
};

export const CustomSizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  ),
};

