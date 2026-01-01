import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Design System/Input/Slider',
  component: Slider,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A slider component with default, neon, and rating variants. Supports horizontal and vertical orientations.',
      },
    },
    designTokens: {
      colors: ['--primary', '--primary-foreground', '--background', '--foreground', '--border', '--muted-foreground'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/slider.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'neon', 'rating'],
      description: 'Slider variant style',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Slider orientation',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
    },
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
      description: 'Step increment',
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    orientation: 'horizontal',
    disabled: false,
    min: 0,
    max: 100,
    step: 1,
    defaultValue: [50],
  },
  render: (args) => (
    <div className="w-[350px] space-y-2">
      <Label>Volume</Label>
      <Slider {...args} />
    </div>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Volume: 75%</Label>
        <Slider defaultValue={[75]} max={100} />
      </div>
      <div className="space-y-2">
        <Label>Brightness: 60%</Label>
        <Slider defaultValue={[60]} max={100} />
      </div>
    </div>
  ),
};

export const WithRange: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label>Price Range</Label>
      <Slider defaultValue={[20, 80]} max={100} />
    </div>
  ),
};

export const CustomMinMax: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Age: 25 years</Label>
        <Slider defaultValue={[25]} min={18} max={100} step={1} />
      </div>
      <div className="space-y-2">
        <Label>Temperature: 72°F</Label>
        <Slider defaultValue={[72]} min={60} max={80} step={1} />
      </div>
    </div>
  ),
};

export const WithSteps: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Step: 5</Label>
        <Slider defaultValue={[50]} max={100} step={5} />
      </div>
      <div className="space-y-2">
        <Label>Step: 10</Label>
        <Slider defaultValue={[50]} max={100} step={10} />
      </div>
      <div className="space-y-2">
        <Label>Step: 25</Label>
        <Slider defaultValue={[50]} max={100} step={25} />
      </div>
    </div>
  ),
};

export const NeonVariant: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Neon Slider</Label>
        <Slider variant="neon" defaultValue={[50]} max={100} />
      </div>
      <div className="space-y-2">
        <Label>Neon with Glow</Label>
        <Slider variant="neon" defaultValue={[75]} max={100} showGlow />
      </div>
    </div>
  ),
};

export const RatingVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>5 Star Rating</Label>
        <Slider variant="rating" defaultValue={[3]} maxRating={5} allowHalf />
      </div>
      <div className="space-y-2">
        <Label>10 Star Rating</Label>
        <Slider variant="rating" defaultValue={[7]} maxRating={10} allowHalf={false} />
      </div>
      <div className="space-y-2">
        <Label>Rating (Full Stars Only)</Label>
        <Slider variant="rating" defaultValue={[4]} maxRating={5} allowHalf={false} />
      </div>
    </div>
  ),
};

export const WithTooltip: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>With Tooltip</Label>
        <Slider defaultValue={[50]} max={100} showTooltip tooltipContent={(value) => `${value}%`} />
      </div>
      <div className="space-y-2">
        <Label>Custom Tooltip</Label>
        <Slider defaultValue={[75]} max={100} showTooltip tooltipContent={(value) => `Value: ${value}`} />
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Disabled</Label>
        <Slider defaultValue={[50]} max={100} disabled />
      </div>
      <div className="space-y-2">
        <Label>Disabled (at max)</Label>
        <Slider defaultValue={[100]} max={100} disabled />
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex gap-8">
      <div className="space-y-2 h-[200px]">
        <Label>Vertical Slider</Label>
        <Slider orientation="vertical" defaultValue={[50]} max={100} className="h-full" />
      </div>
      <div className="space-y-2 h-[200px]">
        <Label>Vertical Neon</Label>
        <Slider variant="neon" orientation="vertical" defaultValue={[75]} max={100} className="h-full" />
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Default Variant</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Volume</Label>
            <Slider defaultValue={[50]} max={100} />
          </div>
          <div className="space-y-2">
            <Label>Range</Label>
            <Slider defaultValue={[20, 80]} max={100} />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Neon Variant</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Neon Slider</Label>
            <Slider variant="neon" defaultValue={[60]} max={100} />
          </div>
          <div className="space-y-2">
            <Label>Neon with Glow</Label>
            <Slider variant="neon" defaultValue={[80]} max={100} showGlow />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Rating Variant</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>5 Star Rating</Label>
            <Slider variant="rating" defaultValue={[4]} maxRating={5} allowHalf />
          </div>
        </div>
      </div>
    </div>
  ),
};

