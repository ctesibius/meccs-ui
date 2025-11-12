import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@/components/ui/progress';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays an indicator showing the completion progress of a task.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Progress value (0-100)',
    },
    max: {
      control: 'number',
      description: 'Maximum value',
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 33,
  },
};

export const Values: Story = {
  render: () => (
    <div className="space-y-4 w-[400px]">
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>0%</span>
        </div>
        <Progress value={0} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>25%</span>
        </div>
        <Progress value={25} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>50%</span>
        </div>
        <Progress value={50} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>75%</span>
        </div>
        <Progress value={75} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>100%</span>
        </div>
        <Progress value={100} />
      </div>
    </div>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <div className="space-y-4 w-[400px]">
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span>Uploading files</span>
          <span>45%</span>
        </div>
        <Progress value={45} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span>Processing data</span>
          <span>78%</span>
        </div>
        <Progress value={78} />
      </div>
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span>Almost done</span>
          <span>95%</span>
        </div>
        <Progress value={95} />
      </div>
    </div>
  ),
};

export const Animated: Story = {
  render: () => {
    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 10;
        });
      }, 500);
      return () => clearInterval(timer);
    }, []);

    return (
      <div className="w-[400px]">
        <div className="flex justify-between text-sm mb-2">
          <span>Loading...</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} />
      </div>
    );
  },
};

import React from 'react';

