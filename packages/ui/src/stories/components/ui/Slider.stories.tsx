import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'An input where the user selects a value from within a given range.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    min: {
      control: 'number',
      description: 'Minimum value',
    },
    max: {
      control: 'number',
      description: 'Maximum value',
    },
    step: {
      control: 'number',
      description: 'Step value',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultValue: [50],
  },
};

export const WithLabel: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label>Volume</Label>
      <Slider defaultValue={[50]} max={100} step={1} />
    </div>
  ),
};

export const WithTooltip: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label>Volume with tooltip</Label>
      <Slider defaultValue={[50]} max={100} showTooltip />
    </div>
  ),
};

export const Range: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label>Price Range</Label>
      <Slider defaultValue={[20, 80]} max={100} step={1} />
    </div>
  ),
};

export const CustomRange: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label>Temperature (0-100°C)</Label>
      <Slider defaultValue={[25]} min={0} max={100} step={1} showTooltip />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label>Disabled slider</Label>
      <Slider defaultValue={[50]} disabled />
    </div>
  ),
};

export const Steps: Story = {
  render: () => (
    <div className="space-y-6 w-[300px]">
      <div className="space-y-2">
        <Label>Step: 1</Label>
        <Slider defaultValue={[50]} max={100} step={1} />
      </div>
      <div className="space-y-2">
        <Label>Step: 5</Label>
        <Slider defaultValue={[50]} max={100} step={5} />
      </div>
      <div className="space-y-2">
        <Label>Step: 10</Label>
        <Slider defaultValue={[50]} max={100} step={10} />
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [value, setValue] = React.useState([50]);
    return (
      <div className="space-y-2 w-[300px]">
        <Label>Value: {value[0]}</Label>
        <Slider value={value} onValueChange={setValue} max={100} />
      </div>
    );
  },
};

import React from 'react';

