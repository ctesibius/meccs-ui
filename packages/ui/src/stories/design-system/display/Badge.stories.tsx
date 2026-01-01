import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '@/components/ui/badge';
import { X, Check, AlertCircle, Info, Star } from 'lucide-react';

const meta = {
  title: 'Design System/Display/Badge',
  component: Badge,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A versatile badge component with multiple variants, styles, shapes, icons, images, and dismissible functionality. Use the Color Theme toolbar control to switch between Blue and Green themes.',
      },
    },
    designTokens: {
      colors: ['--primary', '--primary-foreground', '--secondary', '--secondary-foreground', '--destructive', '--destructive-foreground', '--success', '--success-foreground', '--warning', '--warning-foreground', '--info', '--info-foreground', '--accent', '--accent-foreground', '--border', '--background', '--foreground'],
      spacing: ['--spacing-1', '--spacing-2'],
      typography: ['--font-size-xs', '--font-size-sm', '--font-weight-medium'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/badge.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'success', 'warning', 'info', 'accent', 'outline'],
    },
    style: {
      control: 'select',
      options: ['solid', 'outline', 'subtle', 'glow', 'flat'],
    },
    shape: {
      control: 'select',
      options: ['default', 'pill'],
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Badge',
  },
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="accent">Accent</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const Styles: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Solid Style</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" style="solid">Solid Default</Badge>
          <Badge variant="success" style="solid">Solid Success</Badge>
          <Badge variant="destructive" style="solid">Solid Destructive</Badge>
          <Badge variant="warning" style="solid">Solid Warning</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Outline Style</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" style="outline">Outline Default</Badge>
          <Badge variant="success" style="outline">Outline Success</Badge>
          <Badge variant="destructive" style="outline">Outline Destructive</Badge>
          <Badge variant="warning" style="outline">Outline Warning</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Subtle Style</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" style="subtle">Subtle Default</Badge>
          <Badge variant="success" style="subtle">Subtle Success</Badge>
          <Badge variant="destructive" style="subtle">Subtle Destructive</Badge>
          <Badge variant="warning" style="subtle">Subtle Warning</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Glow Style</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" style="glow">Glow Default</Badge>
          <Badge variant="success" style="glow">Glow Success</Badge>
          <Badge variant="destructive" style="glow">Glow Destructive</Badge>
          <Badge variant="warning" style="glow">Glow Warning</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Flat Style</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" style="flat">Flat Default</Badge>
          <Badge variant="success" style="flat">Flat Success</Badge>
          <Badge variant="destructive" style="flat">Flat Destructive</Badge>
          <Badge variant="warning" style="flat">Flat Warning</Badge>
        </div>
      </div>
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Rounded (Default)</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" shape="default">Rounded</Badge>
          <Badge variant="success" shape="default">Rounded Success</Badge>
          <Badge variant="destructive" shape="default">Rounded Destructive</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Pill</h4>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" shape="pill">Pill</Badge>
          <Badge variant="success" shape="pill">Pill Success</Badge>
          <Badge variant="destructive" shape="pill">Pill Destructive</Badge>
        </div>
      </div>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">With React Icons</h4>
        <div className="flex flex-wrap gap-2">
          <Badge icon={<Check className="w-4 h-4" />}>Verified</Badge>
          <Badge variant="success" icon={<Check className="w-4 h-4" />}>Success</Badge>
          <Badge variant="warning" icon={<AlertCircle className="w-4 h-4" />}>Warning</Badge>
          <Badge variant="info" icon={<Info className="w-4 h-4" />}>Info</Badge>
          <Badge variant="accent" icon={<Star className="w-4 h-4" />}>Featured</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">With Icon URLs</h4>
        <div className="flex flex-wrap gap-2">
          <Badge icon="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect width='16' height='16' fill='%23e0e0e0'/%3E%3C/svg%3E" iconSize={16}>With Image Icon</Badge>
        </div>
      </div>
    </div>
  ),
};

export const WithImages: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">With Avatar Images</h4>
        <div className="flex flex-wrap gap-2">
          <Badge image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Crect width='20' height='20' fill='%23e0e0e0'/%3E%3C/svg%3E" imageSize={20}>User</Badge>
          <Badge variant="success" image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23e0e0e0'/%3E%3C/svg%3E" imageSize={24}>Team Member</Badge>
          <Badge variant="accent" image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Crect width='28' height='28' fill='%23e0e0e0'/%3E%3C/svg%3E" imageSize={28}>Admin</Badge>
        </div>
      </div>
    </div>
  ),
};

export const Dismissible: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">With Remove Button</h4>
        <div className="flex flex-wrap gap-2">
          <Badge onRemove={() => alert('Removed!')}>Dismissible</Badge>
          <Badge variant="success" onRemove={() => alert('Removed!')}>Success Badge</Badge>
          <Badge variant="destructive" onRemove={() => alert('Removed!')}>Error Badge</Badge>
          <Badge variant="warning" style="outline" onRemove={() => alert('Removed!')}>Warning Badge</Badge>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">With Icon and Remove</h4>
        <div className="flex flex-wrap gap-2">
          <Badge icon={<Check className="w-4 h-4" />} onRemove={() => alert('Removed!')}>
            Verified User
          </Badge>
          <Badge variant="info" icon={<Info className="w-4 h-4" />} onRemove={() => alert('Removed!')}>
            Notification
          </Badge>
        </div>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge disabled>Disabled</Badge>
      <Badge variant="success" disabled>Disabled Success</Badge>
      <Badge variant="destructive" disabled>Disabled Destructive</Badge>
      <Badge variant="warning" style="outline" disabled>Disabled Outline</Badge>
    </div>
  ),
};

export const Combinations: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">All Variants × All Styles</h3>
        <div className="space-y-3">
          {(['default', 'secondary', 'destructive', 'success', 'warning', 'info', 'accent'] as const).map((variant) => (
            <div key={variant} className="flex flex-wrap gap-2">
              <Badge variant={variant} style="solid">{variant} solid</Badge>
              <Badge variant={variant} style="outline">{variant} outline</Badge>
              <Badge variant={variant} style="subtle">{variant} subtle</Badge>
              <Badge variant={variant} style="glow">{variant} glow</Badge>
              <Badge variant={variant} style="flat">{variant} flat</Badge>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Pill Shape Combinations</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="default" shape="pill" style="solid">Pill Solid</Badge>
          <Badge variant="success" shape="pill" style="outline">Pill Outline</Badge>
          <Badge variant="destructive" shape="pill" style="subtle">Pill Subtle</Badge>
          <Badge variant="warning" shape="pill" style="glow">Pill Glow</Badge>
          <Badge variant="info" shape="pill" style="flat">Pill Flat</Badge>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Complex Examples</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" icon={<Check className="w-4 h-4" />} shape="pill" style="glow">
            Verified
          </Badge>
          <Badge variant="info" icon={<Info className="w-4 h-4" />} onRemove={() => {}} style="outline">
            Dismissible Info
          </Badge>
          <Badge variant="accent" image="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Crect width='20' height='20' fill='%23e0e0e0'/%3E%3C/svg%3E" imageSize={20} shape="pill">
            User Badge
          </Badge>
        </div>
      </div>
    </div>
  ),
};
