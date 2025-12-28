import type { Meta, StoryObj } from '@storybook/react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const meta = {
  title: 'Design System/Action/ThemeToggle',
  component: ThemeToggle,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A theme toggle component for switching between light, dark, and system themes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['button', 'radio'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ThemeToggle />
  ),
};

export const ButtonMode: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <ThemeToggle mode="button" size="icon" />
      <ThemeToggle mode="button" size="sm" />
      <ThemeToggle mode="button" size="default" />
      <ThemeToggle mode="button" size="lg" />
    </div>
  ),
};

export const RadioMode: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold mb-2">Horizontal</p>
        <ThemeToggle mode="radio" orientation="horizontal" />
      </div>
      <div>
        <p className="text-sm font-semibold mb-2">Vertical</p>
        <ThemeToggle mode="radio" orientation="vertical" />
      </div>
    </div>
  ),
};

export const AllModes: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Button Mode</h3>
        <ThemeToggle mode="button" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Radio Mode (Horizontal)</h3>
        <ThemeToggle mode="radio" orientation="horizontal" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Radio Mode (Vertical)</h3>
        <ThemeToggle mode="radio" orientation="vertical" />
      </div>
    </div>
  ),
};

