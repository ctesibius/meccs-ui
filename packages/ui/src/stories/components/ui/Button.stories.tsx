import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/ui/button';
import { Loader2, Mail, ArrowRight } from 'lucide-react';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants, sizes, and states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'success', 'warning', 'info', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual style variant of the button',
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'Size of the button',
    },
    isLoading: {
      control: 'boolean',
      description: 'Shows a loading spinner',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button',
    },
    active: {
      control: 'boolean',
      description: 'Shows active state',
    },
    activeVariant: {
      control: 'select',
      options: ['primary', 'accent', 'underline', 'badge', 'soft', 'muted', 'custom'],
      description: 'Style of active state',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as child component',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="success">Success</Button>
      <Button variant="warning">Warning</Button>
      <Button variant="info">Info</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">
        <Mail className="h-4 w-4" />
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button leftIcon={<Mail className="h-4 w-4" />}>Email</Button>
      <Button rightIcon={<ArrowRight className="h-4 w-4" />}>Continue</Button>
      <Button leftIcon={<Mail className="h-4 w-4" />} rightIcon={<ArrowRight className="h-4 w-4" />}>
        Send Email
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button isLoading>Loading</Button>
      <Button isLoading variant="outline">
        Loading Outline
      </Button>
      <Button isLoading variant="destructive">
        Loading Destructive
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button disabled>Disabled</Button>
      <Button disabled variant="outline">
        Disabled Outline
      </Button>
      <Button disabled variant="ghost">
        Disabled Ghost
      </Button>
    </div>
  ),
};

export const ActiveStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-4">
        <Button active activeVariant="primary">
          Active Primary
        </Button>
        <Button active activeVariant="accent">
          Active Accent
        </Button>
        <Button active activeVariant="soft">
          Active Soft
        </Button>
        <Button active activeVariant="muted">
          Active Muted
        </Button>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button active activeVariant="underline">
          Active Underline
        </Button>
        <Button active activeVariant="badge">
          Active Badge
        </Button>
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  args: {
    children: 'Click me',
    variant: 'default',
    onClick: () => alert('Button clicked!'),
  },
};

