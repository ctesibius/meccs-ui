import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Design System/Feedback/Progress',
  component: Progress,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A progress bar component for displaying completion status.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
    max: {
      control: { type: 'number' },
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label>Progress</Label>
      <Progress value={33} />
    </div>
  ),
};

export const DifferentValues: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>0%</Label>
        <Progress value={0} />
      </div>
      <div className="space-y-2">
        <Label>25%</Label>
        <Progress value={25} />
      </div>
      <div className="space-y-2">
        <Label>50%</Label>
        <Progress value={50} />
      </div>
      <div className="space-y-2">
        <Label>75%</Label>
        <Progress value={75} />
      </div>
      <div className="space-y-2">
        <Label>100%</Label>
        <Progress value={100} />
      </div>
    </div>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <Label>Upload Progress</Label>
          <span>45%</span>
        </div>
        <Progress value={45} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <Label>Download Progress</Label>
          <span>78%</span>
        </div>
        <Progress value={78} />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <Label>Installation</Label>
          <span>100%</span>
        </div>
        <Progress value={100} />
      </div>
    </div>
  ),
};

export const CustomMax: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Progress: 5/10</Label>
        <Progress value={5} max={10} />
      </div>
      <div className="space-y-2">
        <Label>Progress: 3/5</Label>
        <Progress value={3} max={5} />
      </div>
      <div className="space-y-2">
        <Label>Progress: 7/20</Label>
        <Progress value={7} max={20} />
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Default Height</Label>
        <Progress value={50} />
      </div>
      <div className="space-y-2">
        <Label>Thin (h-2)</Label>
        <Progress value={50} className="h-2" />
      </div>
      <div className="space-y-2">
        <Label>Thick (h-6)</Label>
        <Progress value={50} className="h-6" />
      </div>
    </div>
  ),
};

export const LoadingStates: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Starting...</Label>
        <Progress value={5} />
      </div>
      <div className="space-y-2">
        <Label>In Progress...</Label>
        <Progress value={45} />
      </div>
      <div className="space-y-2">
        <Label>Almost Done...</Label>
        <Progress value={90} />
      </div>
      <div className="space-y-2">
        <Label>Complete</Label>
        <Progress value={100} />
      </div>
    </div>
  ),
};

