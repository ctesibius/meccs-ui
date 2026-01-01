import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@/components/ui/button';
import { Mail, ArrowRight, Download, Upload, Trash2, Check, X } from 'lucide-react';

const meta = {
  title: 'Design System/Action/Button',
  component: Button,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants, sizes, states, icons, and active states. Use the Color Theme toolbar control to switch between Blue and Green themes.',
      },
    },
    designTokens: {
      colors: ['--primary', '--primary-foreground', '--destructive', '--destructive-foreground', '--success', '--success-foreground', '--warning', '--warning-foreground', '--info', '--info-foreground', '--secondary', '--secondary-foreground', '--accent', '--accent-foreground', '--border', '--background', '--foreground'],
      spacing: ['--spacing-2', '--spacing-3', '--spacing-4', '--spacing-8'],
      typography: ['--font-size-sm', '--font-weight-medium'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/button.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'success', 'warning', 'info', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
    isLoading: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    active: {
      control: 'boolean',
    },
    activeVariant: {
      control: 'select',
      options: ['primary', 'accent', 'underline', 'badge', 'soft', 'muted', 'custom'],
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
    <div className="flex flex-wrap items-center gap-4">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">
        <Mail className="h-4 w-4" />
      </Button>
    </div>
  ),
};

export const WithLeftIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button leftIcon={<Mail className="h-4 w-4" />}>Email</Button>
      <Button variant="outline" leftIcon={<Download className="h-4 w-4" />}>Download</Button>
      <Button variant="destructive" leftIcon={<Trash2 className="h-4 w-4" />}>Delete</Button>
      <Button variant="success" leftIcon={<Check className="h-4 w-4" />}>Confirm</Button>
    </div>
  ),
};

export const WithRightIcon: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button rightIcon={<ArrowRight className="h-4 w-4" />}>Continue</Button>
      <Button variant="outline" rightIcon={<Upload className="h-4 w-4" />}>Upload</Button>
      <Button variant="info" rightIcon={<ArrowRight className="h-4 w-4" />}>Next</Button>
    </div>
  ),
};

export const WithBothIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button leftIcon={<Download className="h-4 w-4" />} rightIcon={<ArrowRight className="h-4 w-4" />}>
        Download & Continue
      </Button>
      <Button variant="outline" leftIcon={<Mail className="h-4 w-4" />} rightIcon={<Check className="h-4 w-4" />}>
        Send Email
      </Button>
    </div>
  ),
};

export const WithChildrenIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button>
        <Mail className="mr-2 h-4 w-4" />
        Email
      </Button>
      <Button>
        Send
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <Button variant="outline">
        <Mail className="mr-2 h-4 w-4" />
        With Icon
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button isLoading>Loading</Button>
      <Button isLoading variant="outline">Loading Outline</Button>
      <Button isLoading variant="destructive">Loading Destructive</Button>
      <Button isLoading variant="success">Loading Success</Button>
      <Button isLoading leftIcon={<Mail className="h-4 w-4" />}>Loading with Icon</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button disabled>Disabled</Button>
      <Button disabled variant="outline">Disabled Outline</Button>
      <Button disabled variant="ghost">Disabled Ghost</Button>
      <Button disabled variant="destructive">Disabled Destructive</Button>
      <Button disabled leftIcon={<Mail className="h-4 w-4" />}>Disabled with Icon</Button>
    </div>
  ),
};

export const ActiveStates: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Primary Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="primary">Active Primary</Button>
          <Button variant="outline" active activeVariant="primary">Active Outline</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Accent Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="accent">Active Accent</Button>
          <Button variant="ghost" active activeVariant="accent">Active Ghost</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Soft Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="soft">Active Soft</Button>
          <Button variant="ghost" active activeVariant="soft">Active Ghost Soft</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Muted Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="muted">Active Muted</Button>
          <Button variant="outline" active activeVariant="muted">Active Outline Muted</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Underline Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="underline">Active Underline</Button>
          <Button variant="ghost" active activeVariant="underline">Active Ghost Underline</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Badge Active</h4>
        <div className="flex flex-wrap gap-2">
          <Button active activeVariant="badge">Active Badge</Button>
          <Button variant="ghost" active activeVariant="badge">Active Ghost Badge</Button>
        </div>
      </div>
    </div>
  ),
};

export const AllVariantsInSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Small Size</h4>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="default">Default</Button>
          <Button size="sm" variant="destructive">Destructive</Button>
          <Button size="sm" variant="success">Success</Button>
          <Button size="sm" variant="outline">Outline</Button>
          <Button size="sm" variant="ghost">Ghost</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Default Size</h4>
        <div className="flex flex-wrap gap-2">
          <Button size="default" variant="default">Default</Button>
          <Button size="default" variant="destructive">Destructive</Button>
          <Button size="default" variant="success">Success</Button>
          <Button size="default" variant="outline">Outline</Button>
          <Button size="default" variant="ghost">Ghost</Button>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Large Size</h4>
        <div className="flex flex-wrap gap-2">
          <Button size="lg" variant="default">Default</Button>
          <Button size="lg" variant="destructive">Destructive</Button>
          <Button size="lg" variant="success">Success</Button>
          <Button size="lg" variant="outline">Outline</Button>
          <Button size="lg" variant="ghost">Ghost</Button>
        </div>
      </div>
    </div>
  ),
};

export const IconButtons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="icon" variant="default">
        <Mail className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="outline">
        <Download className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="destructive">
        <Trash2 className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="success">
        <Check className="h-4 w-4" />
      </Button>
      <Button size="icon" variant="ghost">
        <X className="h-4 w-4" />
      </Button>
    </div>
  ),
};

export const Combinations: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Complex Examples</h3>
        <div className="flex flex-wrap gap-4">
          <Button variant="success" leftIcon={<Check className="h-4 w-4" />} rightIcon={<ArrowRight className="h-4 w-4" />}>
            Complete & Continue
          </Button>
          <Button variant="destructive" leftIcon={<Trash2 className="h-4 w-4" />} isLoading>
            Deleting...
          </Button>
          <Button variant="outline" active activeVariant="primary" leftIcon={<Mail className="h-4 w-4" />}>
            Active Email
          </Button>
          <Button size="lg" variant="default" leftIcon={<Download className="h-4 w-4" />}>
            Large Download
          </Button>
        </div>
      </div>
    </div>
  ),
};
