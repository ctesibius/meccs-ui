import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '@/components/ui/checkbox';

const meta = {
  title: 'Design System/Input/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A checkbox component with square and round variants, featuring animated interactions.',
      },
    },
    designTokens: {
      colors: ['--primary', '--primary-foreground', '--border', '--background', '--foreground', '--muted-foreground'],
      spacing: ['--spacing-2', '--spacing-3'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/checkbox.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['square', 'round'],
      description: 'Checkbox variant style',
    },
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
      description: 'Whether the checkbox is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the checkbox is required',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Indeterminate state (partially checked)',
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'square',
    defaultChecked: false,
  },
  render: (args) => (
    <div className="space-y-4">
      <Checkbox {...args}>Square checkbox (default)</Checkbox>
      <Checkbox {...args} defaultChecked>Checked square checkbox</Checkbox>
    </div>
  ),
};

export const SquareVariant: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <Checkbox variant="square">Unchecked</Checkbox>
      <Checkbox variant="square" defaultChecked>Checked</Checkbox>
      <Checkbox variant="square" disabled>Disabled</Checkbox>
      <Checkbox variant="square" disabled defaultChecked>Disabled (checked)</Checkbox>
    </div>
  ),
};

export const RoundVariant: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Checkbox variant="round" />
        <span>Round checkbox (unchecked)</span>
      </div>
      <div className="flex items-center gap-4">
        <Checkbox variant="round" defaultChecked />
        <span>Round checkbox (checked)</span>
      </div>
      <div className="flex items-center gap-4">
        <Checkbox variant="round" disabled />
        <span>Round checkbox (disabled)</span>
      </div>
      <div className="flex items-center gap-4">
        <Checkbox variant="round" disabled defaultChecked />
        <span>Round checkbox (disabled, checked)</span>
      </div>
    </div>
  ),
};

export const WithLabels: Story = {
  render: () => (
    <div className="space-y-3 w-[300px]">
      <Checkbox variant="square">Accept terms and conditions</Checkbox>
      <Checkbox variant="square" defaultChecked>Subscribe to newsletter</Checkbox>
      <Checkbox variant="square">Enable two-factor authentication</Checkbox>
      <Checkbox variant="square" defaultChecked>Share analytics data</Checkbox>
    </div>
  ),
};

export const CheckboxList: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <h4 className="text-sm font-semibold mb-3">Select your interests:</h4>
      <Checkbox variant="square">Technology</Checkbox>
      <Checkbox variant="square" defaultChecked>Design</Checkbox>
      <Checkbox variant="square">Business</Checkbox>
      <Checkbox variant="square">Marketing</Checkbox>
      <Checkbox variant="square" defaultChecked>Development</Checkbox>
    </div>
  ),
};

export const DisabledStates: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <div>
        <h4 className="text-sm font-semibold mb-2">Square Variant</h4>
        <div className="space-y-2">
          <Checkbox variant="square" disabled>Disabled unchecked</Checkbox>
          <Checkbox variant="square" disabled defaultChecked>Disabled checked</Checkbox>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Round Variant</h4>
        <div className="flex items-center gap-4">
          <Checkbox variant="round" disabled />
          <span>Disabled unchecked</span>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <Checkbox variant="round" disabled defaultChecked />
          <span>Disabled checked</span>
        </div>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Square Variants</h3>
        <div className="space-y-2">
          <Checkbox variant="square">Square - Unchecked</Checkbox>
          <Checkbox variant="square" defaultChecked>Square - Checked</Checkbox>
          <Checkbox variant="square" disabled>Square - Disabled</Checkbox>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Round Variants</h3>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Checkbox variant="round" />
            <span>Round - Unchecked</span>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox variant="round" defaultChecked />
            <span>Round - Checked</span>
          </div>
          <div className="flex items-center gap-3">
            <Checkbox variant="round" disabled />
            <span>Round - Disabled</span>
          </div>
        </div>
      </div>
    </div>
  ),
};

