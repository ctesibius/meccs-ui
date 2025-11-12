import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile input component with multiple sizes and types.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'date', 'file'],
      description: 'Input type',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Size of the input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the input',
    },
    required: {
      control: 'boolean',
      description: 'Marks the input as required',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <div>
        <Label>Small</Label>
        <Input size="sm" placeholder="Small input" />
      </div>
      <div>
        <Label>Default</Label>
        <Input size="default" placeholder="Default input" />
      </div>
      <div>
        <Label>Large</Label>
        <Input size="lg" placeholder="Large input" />
      </div>
    </div>
  ),
};

export const Types: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <div>
        <Label>Text</Label>
        <Input type="text" placeholder="Text input" />
      </div>
      <div>
        <Label>Email</Label>
        <Input type="email" placeholder="email@example.com" />
      </div>
      <div>
        <Label>Password</Label>
        <Input type="password" placeholder="Password" />
      </div>
      <div>
        <Label>Number</Label>
        <Input type="number" placeholder="123" />
      </div>
      <div>
        <Label>Search</Label>
        <Input type="search" placeholder="Search..." />
      </div>
      <div>
        <Label>Date</Label>
        <Input type="date" />
      </div>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="name@example.com" />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <Input disabled placeholder="Disabled input" />
      <Input disabled value="Disabled with value" />
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label htmlFor="required">Required Field *</Label>
      <Input id="required" required placeholder="This field is required" />
    </div>
  ),
};

export const Error: Story = {
  render: () => (
    <div className="space-y-2 w-[300px]">
      <Label htmlFor="error">Email</Label>
      <Input
        id="error"
        type="email"
        placeholder="email@example.com"
        aria-invalid="true"
        defaultValue="invalid-email"
      />
      <p className="text-sm text-destructive">Please enter a valid email address</p>
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <div className="space-y-4 w-[350px]">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="John Doe" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="john@example.com" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
      </div>
    </div>
  ),
};

