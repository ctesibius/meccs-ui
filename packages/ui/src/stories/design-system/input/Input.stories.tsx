import type { Meta, StoryObj } from '@storybook/react';
import { Input, InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@/components/ui/input';

const meta = {
  title: 'Design System/Input/Input',
  component: Input,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A versatile input component with built-in floating labels, size variants, and error states.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--input', '--primary', '--destructive', '--muted-foreground'],
      spacing: ['--spacing-1', '--spacing-2', '--spacing-3', '--spacing-4'],
      typography: ['--font-size-sm', '--font-size-xs'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/input.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Size variant of the input',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'file'],
      description: 'Input type',
    },
    label: {
      control: 'text',
      description: 'Label text for the input',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    required: {
      control: 'boolean',
      description: 'Whether the input is required',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    error: {
      control: 'boolean',
      description: 'Indicates an error state',
    },
    helperText: {
      control: 'text',
      description: 'Helper text displayed below the input',
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Input label="Small Input" size="sm" placeholder="Small size" />
      </div>
      <div className="space-y-2">
        <Input label="Default Input" size="default" placeholder="Default size" />
      </div>
      <div className="space-y-2">
        <Input label="Large Input" size="lg" placeholder="Large size" />
      </div>
    </div>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Input label="Email" type="email" defaultValue="john@example.com" />
      </div>
      <div className="space-y-2">
        <Input label="Name" defaultValue="John Doe" />
      </div>
      <div className="space-y-2">
        <Input label="Phone" type="tel" defaultValue="+1 (555) 123-4567" />
      </div>
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Input label="Email" type="email" required />
      </div>
      <div className="space-y-2">
        <Input label="Password" type="password" required />
      </div>
      <div className="space-y-2">
        <Input label="Full Name" required />
      </div>
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Input
        label="Email"
        type="email"
        defaultValue="invalid-email"
        error
        helperText="Please enter a valid email address"
      />
      <Input
        label="Password"
        type="password"
        error
        helperText="Password must be at least 8 characters"
      />
    </div>
  ),
};

export const WithHelperText: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Input
        label="Password"
        type="password"
        helperText="Must be at least 8 characters"
      />
      <Input
        label="Username"
        helperText="Choose a unique username"
      />
      <Input
        label="Email"
        type="email"
        helperText="We'll never share your email"
      />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Input label="Disabled Input" disabled />
      </div>
      <div className="space-y-2">
        <Input label="Disabled with Value" defaultValue="Cannot edit" disabled />
      </div>
    </div>
  ),
};

export const InputTypes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Input label="Text" type="text" placeholder="Enter text" />
      </div>
      <div className="space-y-2">
        <Input label="Email" type="email" placeholder="email@example.com" />
      </div>
      <div className="space-y-2">
        <Input label="Password" type="password" placeholder="Enter password" />
      </div>
      <div className="space-y-2">
        <Input label="Number" type="number" placeholder="123" />
      </div>
      <div className="space-y-2">
        <Input label="Phone" type="tel" placeholder="+1 (555) 123-4567" />
      </div>
      <div className="space-y-2">
        <Input label="URL" type="url" placeholder="https://example.com" />
      </div>
      <div className="space-y-2">
        <Input label="Search" type="search" placeholder="Search..." />
      </div>
      <div className="space-y-2">
        <Input label="File" type="file" />
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="w-full max-w-4xl space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Size Variants</h3>
        <div className="space-y-4">
          <Input label="Small" size="sm" />
          <Input label="Default" size="default" />
          <Input label="Large" size="lg" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">States</h3>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Normal" />
          <Input label="Required" required />
          <Input label="Disabled" disabled />
          <Input label="Error" error helperText="This field has an error" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">With Helper Text</h3>
        <div className="space-y-4">
          <Input
            label="Password"
            type="password"
            helperText="Must be at least 8 characters"
          />
          <Input
            label="Email"
            type="email"
            error
            helperText="Please enter a valid email address"
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">With Values</h3>
        <div className="space-y-4">
          <Input label="Email" type="email" defaultValue="user@example.com" />
          <Input label="Name" defaultValue="John Doe" />
        </div>
      </div>
    </div>
  ),
};

export const OTPInput: Story = {
  render: () => (
    <div className="w-[350px] space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">6-Digit OTP</h3>
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">4-Digit OTP</h3>
        <InputOTP maxLength={4}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">OTP with Separator</h3>
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">8-Digit OTP with Separator</h3>
        <InputOTP maxLength={8}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
            <InputOTPSlot index={6} />
            <InputOTPSlot index={7} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">OTP with Value</h3>
        <InputOTP maxLength={6} value="123456">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-2">Disabled OTP</h3>
        <InputOTP maxLength={6} disabled>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    </div>
  ),
};
