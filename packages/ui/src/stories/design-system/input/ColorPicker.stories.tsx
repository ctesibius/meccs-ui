import type { Meta, StoryObj } from '@storybook/react';
import { ColorPicker } from '@/components/ui/color-picker';

const meta = {
  title: 'Design System/Input/ColorPicker',
  component: ColorPicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A color picker component with OKLCH color space support, available in popover and inline variants.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['popover', 'inline'],
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px]">
      <ColorPicker
        value="oklch(0.75 0.15 240)"
        onChange={(color) => console.log('Color:', color)}
      />
    </div>
  ),
};

export const PopoverVariant: Story = {
  render: () => (
    <div className="w-[350px]">
      <ColorPicker
        variant="popover"
        value="oklch(0.75 0.15 240)"
        onChange={(color) => console.log('Color:', color)}
      />
    </div>
  ),
};

export const InlineVariant: Story = {
  render: () => (
    <div className="w-full max-w-2xl">
      <ColorPicker
        variant="inline"
        value="oklch(0.75 0.15 240)"
        onChange={(color) => console.log('Color:', color)}
      />
    </div>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <ColorPicker
        value="oklch(0.5 0.2 120)"
        onChange={(color) => console.log('Color:', color)}
      />
      <ColorPicker
        value="oklch(0.8 0.1 0)"
        onChange={(color) => console.log('Color:', color)}
      />
      <ColorPicker
        value="oklch(0.3 0.15 280)"
        onChange={(color) => console.log('Color:', color)}
      />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px]">
      <ColorPicker
        value="oklch(0.75 0.15 240)"
        disabled
        onChange={(color) => console.log('Color:', color)}
      />
    </div>
  ),
};

