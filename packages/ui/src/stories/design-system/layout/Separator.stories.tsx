import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '@/components/ui/separator';

const meta = {
  title: 'Design System/Layout/Separator',
  component: Separator,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A separator component with multiple variants for horizontal and vertical dividers.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'solid', 'shadow-outset', 'shadow-inset', 'dotted', 'dashed', 'glow', 'thick', 'gradient', 'double', 'fade-strong', 'arrow-down', 'tab-down', 'stopper', 'dot', 'text-decoration', 'shiny-corner', 'shiny-edge'],
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="space-y-4">
      <div>Content above</div>
      <Separator />
      <div>Content below</div>
    </div>
  ),
};

export const HorizontalVariants: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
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

export const DecorativeVariants: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h4 className="text-sm font-semibold mb-2">Arrow Down</h4>
        <Separator variant="arrow-down" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Tab Down</h4>
        <Separator variant="tab-down" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Stopper</h4>
        <Separator variant="stopper" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Dot</h4>
        <Separator variant="dot" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Text Decoration</h4>
        <Separator variant="text-decoration" textContent="OR" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Shiny Corner</h4>
        <Separator variant="shiny-corner" />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Shiny Edge</h4>
        <Separator variant="shiny-edge" />
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center gap-4 h-[200px]">
      <div>Left</div>
      <Separator orientation="vertical" />
      <div>Middle</div>
      <Separator orientation="vertical" variant="solid" />
      <div>Right</div>
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div className="space-y-4 w-full max-w-md">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Section Title</h3>
        <p className="text-sm text-muted-foreground">Section description goes here.</p>
      </div>
      <Separator />
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Another Section</h3>
        <p className="text-sm text-muted-foreground">More content here.</p>
      </div>
      <Separator variant="dotted" />
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Final Section</h3>
        <p className="text-sm text-muted-foreground">Last content section.</p>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-3xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Standard Variants</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm mb-1">Default</p>
            <Separator variant="default" />
          </div>
          <div>
            <p className="text-sm mb-1">Solid</p>
            <Separator variant="solid" />
          </div>
          <div>
            <p className="text-sm mb-1">Dotted</p>
            <Separator variant="dotted" />
          </div>
          <div>
            <p className="text-sm mb-1">Dashed</p>
            <Separator variant="dashed" />
          </div>
          <div>
            <p className="text-sm mb-1">Gradient</p>
            <Separator variant="gradient" />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Decorative Variants</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm mb-1">Arrow Down</p>
            <Separator variant="arrow-down" />
          </div>
          <div>
            <p className="text-sm mb-1">Text Decoration</p>
            <Separator variant="text-decoration" textContent="OR" />
          </div>
        </div>
      </div>
    </div>
  ),
};

