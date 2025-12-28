import type { Meta, StoryObj } from '@storybook/react';
import { ColorSlider } from '@/components/ui/color-slider';

const meta = {
  title: 'Design System/Input/ColorSlider',
  component: ColorSlider,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A color slider component for selecting color values with different slider types.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    sliderType: {
      control: 'select',
      options: ['hue', 'saturation', 'lightness', 'custom'],
    },
  },
} satisfies Meta<typeof ColorSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <ColorSlider defaultValue={[50]} min={0} max={100} />
    </div>
  ),
};

export const Hue: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <ColorSlider sliderType="hue" defaultValue={[180]} min={0} max={360} />
    </div>
  ),
};

export const Saturation: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <ColorSlider sliderType="saturation" defaultValue={[50]} min={0} max={100} currentHue={180} />
    </div>
  ),
};

export const Lightness: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <ColorSlider sliderType="lightness" defaultValue={[50]} min={0} max={100} currentHue={180} />
    </div>
  ),
};

export const AllTypes: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Hue Slider</h3>
        <ColorSlider sliderType="hue" defaultValue={[180]} min={0} max={360} className="w-full" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Saturation Slider</h3>
        <ColorSlider sliderType="saturation" defaultValue={[50]} min={0} max={100} currentHue={180} className="w-full" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Lightness Slider</h3>
        <ColorSlider sliderType="lightness" defaultValue={[50]} min={0} max={100} currentHue={180} className="w-full" />
      </div>
    </div>
  ),
};

