import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const meta = {
  title: 'Design System/Layout/AspectRatio',
  component: AspectRatio,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An aspect ratio container component for maintaining consistent proportions.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    ratio: {
      control: { type: 'number', min: 0.1, max: 10, step: 0.1 },
    },
  },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[450px]">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
          <span className="text-sm text-muted-foreground">16:9 Aspect Ratio</span>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const CommonRatios: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-2xl">
      <div>
        <p className="text-sm font-semibold mb-2">1:1 (Square)</p>
        <AspectRatio ratio={1}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">1:1</span>
          </div>
        </AspectRatio>
      </div>
      <div>
        <p className="text-sm font-semibold mb-2">4:3</p>
        <AspectRatio ratio={4 / 3}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">4:3</span>
          </div>
        </AspectRatio>
      </div>
      <div>
        <p className="text-sm font-semibold mb-2">16:9 (Widescreen)</p>
        <AspectRatio ratio={16 / 9}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">16:9</span>
          </div>
        </AspectRatio>
      </div>
      <div>
        <p className="text-sm font-semibold mb-2">21:9 (Ultrawide)</p>
        <AspectRatio ratio={21 / 9}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">21:9</span>
          </div>
        </AspectRatio>
      </div>
    </div>
  ),
};

export const WithImage: Story = {
  render: () => (
    <div className="w-[450px] space-y-4">
      <AspectRatio ratio={16 / 9}>
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450'%3E%3Crect width='800' height='450' fill='%23e0e0e0'/%3E%3C/svg%3E"
          alt="Placeholder"
          className="h-full w-full rounded-lg object-cover"
        />
      </AspectRatio>
    </div>
  ),
};

export const Portrait: Story = {
  render: () => (
    <div className="w-[300px]">
      <AspectRatio ratio={3 / 4}>
        <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
          <span className="text-sm text-muted-foreground">3:4 Portrait</span>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const CustomRatio: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-2xl">
      <div>
        <p className="text-sm font-semibold mb-2">2:1</p>
        <AspectRatio ratio={2}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">2:1</span>
          </div>
        </AspectRatio>
      </div>
      <div>
        <p className="text-sm font-semibold mb-2">1:2 (Tall)</p>
        <AspectRatio ratio={0.5}>
          <div className="flex h-full w-full items-center justify-center bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">1:2</span>
          </div>
        </AspectRatio>
      </div>
    </div>
  ),
};

