import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@/components/ui/separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Visually or semantically separates content.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Orientation of the separator',
    },
    variant: {
      control: 'select',
      options: ['default', 'solid', 'shadow-outset', 'shadow-inset', 'dotted', 'dashed', 'glow', 'thick', 'gradient', 'double', 'fade-strong', 'arrow-down', 'tab-down', 'stopper', 'dot', 'text-decoration', 'shiny-corner', 'shiny-edge'],
      description: 'Visual style variant',
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[300px]">
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Content Above</h4>
        <p className="text-sm text-muted-foreground">
          Some content here.
        </p>
      </div>
      <Separator className="my-4" />
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Content Below</h4>
        <p className="text-sm text-muted-foreground">
          More content here.
        </p>
      </div>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-6 w-[400px]">
      <div>
        <h4 className="text-sm font-semibold mb-2">Default</h4>
        <Separator variant="default" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Solid</h4>
        <Separator variant="solid" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Shadow Outset</h4>
        <Separator variant="shadow-outset" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Shadow Inset</h4>
        <Separator variant="shadow-inset" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Dotted</h4>
        <Separator variant="dotted" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Dashed</h4>
        <Separator variant="dashed" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Glow</h4>
        <Separator variant="glow" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Thick</h4>
        <Separator variant="thick" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Gradient</h4>
        <Separator variant="gradient" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Double</h4>
        <Separator variant="double" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Fade Strong</h4>
        <Separator variant="fade-strong" />
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-20 items-center space-x-4 text-sm">
      <div>Blog</div>
      <Separator orientation="vertical" />
      <div>Docs</div>
      <Separator orientation="vertical" variant="thick" />
      <div>Source</div>
      <Separator orientation="vertical" variant="gradient" />
      <div>About</div>
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <div className="w-[300px]">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
    </div>
  ),
};

