import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Design System/Input/Switch',
  component: Switch,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A toggle switch component for binary choices.',
      },
    },
    designTokens: {
      colors: ['--primary', '--background', '--foreground', '--border', '--muted'],
      spacing: ['--spacing-2'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/switch.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'Controlled checked state',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Default checked state',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the switch is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the switch is required',
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultChecked: false,
    disabled: false,
  },
  render: (args) => (
    <div className="flex items-center space-x-2">
      <Switch id="switch-default" {...args} />
      <Label htmlFor="switch-default">Enable notifications</Label>
    </div>
  ),
};

export const Checked: Story = {
  render: () => (
    <div className="flex items-center space-x-2">
      <Switch id="switch-checked" defaultChecked />
      <Label htmlFor="switch-checked">Notifications enabled</Label>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Switch id="switch-disabled-unchecked" disabled />
        <Label htmlFor="switch-disabled-unchecked">Disabled (unchecked)</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="switch-disabled-checked" disabled defaultChecked />
        <Label htmlFor="switch-disabled-checked">Disabled (checked)</Label>
      </div>
    </div>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="switch-1">Email notifications</Label>
        <Switch id="switch-1" />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="switch-2">Push notifications</Label>
        <Switch id="switch-2" defaultChecked />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="switch-3">SMS notifications</Label>
        <Switch id="switch-3" />
      </div>
    </div>
  ),
};

export const MultipleSwitches: Story = {
  render: () => (
    <div className="space-y-3 w-[300px]">
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div className="space-y-0.5">
          <Label htmlFor="switch-multi-1">Public profile</Label>
          <p className="text-sm text-muted-foreground">Make your profile visible to everyone</p>
        </div>
        <Switch id="switch-multi-1" defaultChecked />
      </div>
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div className="space-y-0.5">
          <Label htmlFor="switch-multi-2">Email updates</Label>
          <p className="text-sm text-muted-foreground">Receive updates via email</p>
        </div>
        <Switch id="switch-multi-2" />
      </div>
      <div className="flex items-center justify-between p-3 border rounded-lg">
        <div className="space-y-0.5">
          <Label htmlFor="switch-multi-3">Marketing emails</Label>
          <p className="text-sm text-muted-foreground">Receive marketing and promotional emails</p>
        </div>
        <Switch id="switch-multi-3" />
      </div>
    </div>
  ),
};

