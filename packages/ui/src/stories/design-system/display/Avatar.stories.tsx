import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup } from '@/components/ui/avatar';

const meta = {
  title: 'Design System/Display/Avatar',
  component: Avatar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An avatar component with default and enhanced variants, supporting images and fallbacks.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'enhanced'],
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='56' height='56' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const WithFallback: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>CD</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const EnhancedVariant: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar variant="enhanced" size="sm">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar variant="enhanced" size="default">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar variant="enhanced" size="lg">
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='56' height='56' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const WithImages: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23ff6b6b'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU1%3C/text%3E%3C/svg%3E" alt="User 1" />
        <AvatarFallback>U1</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%234ecdc4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU2%3C/text%3E%3C/svg%3E" alt="User 2" />
        <AvatarFallback>U2</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%2345b7d1'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU3%3C/text%3E%3C/svg%3E" alt="User 3" />
        <AvatarFallback>U3</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Default Variant</h3>
        <div className="flex items-center gap-4">
          <Avatar size="sm">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar size="default">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='56' height='56' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Enhanced Variant</h3>
        <div className="flex items-center gap-4">
          <Avatar variant="enhanced" size="sm">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar variant="enhanced" size="default">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar variant="enhanced" size="lg">
            <AvatarImage src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Crect width='56' height='56' fill='%23e0e0e0'/%3E%3C/svg%3E" alt="User" />
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  ),
};

export const Stackup: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Project Team Assignment</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Use AvatarGroup to display multiple assigned team members in project management scenarios.
        </p>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Small Team (3 members)</p>
            <AvatarGroup
              avatars={[
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23ff6b6b'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EJD%3C/text%3E%3C/svg%3E",
                  alt: "John Doe",
                  fallback: "JD",
                },
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%234ecdc4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3ESM%3C/text%3E%3C/svg%3E",
                  alt: "Sarah Miller",
                  fallback: "SM",
                },
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%2345b7d1'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EAL%3C/text%3E%3C/svg%3E",
                  alt: "Alex Lee",
                  fallback: "AL",
                },
              ]}
            />
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Large Team with Max Count</p>
            <AvatarGroup
              avatars={[
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23ff6b6b'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU1%3C/text%3E%3C/svg%3E",
                  fallback: "U1",
                },
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%234ecdc4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU2%3C/text%3E%3C/svg%3E",
                  fallback: "U2",
                },
                {
                  src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%2345b7d1'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EU3%3C/text%3E%3C/svg%3E",
                  fallback: "U3",
                },
                {
                  fallback: "U4",
                },
                {
                  fallback: "U5",
                },
                {
                  fallback: "U6",
                },
                {
                  fallback: "U7",
                },
              ]}
              maxCount={3}
            />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Different Sizes</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">Small</p>
            <AvatarGroup
              size="sm"
              avatars={[
                { fallback: "JD" },
                { fallback: "SM" },
                { fallback: "AL" },
              ]}
            />
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Default</p>
            <AvatarGroup
              size="default"
              avatars={[
                { fallback: "JD" },
                { fallback: "SM" },
                { fallback: "AL" },
              ]}
            />
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Large</p>
            <AvatarGroup
              size="lg"
              avatars={[
                { fallback: "JD" },
                { fallback: "SM" },
                { fallback: "AL" },
              ]}
            />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Enhanced Variant</h3>
        <AvatarGroup
          variant="enhanced"
          avatars={[
            {
              src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%23ff6b6b'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EJD%3C/text%3E%3C/svg%3E",
              fallback: "JD",
            },
            {
              src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%234ecdc4'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3ESM%3C/text%3E%3C/svg%3E",
              fallback: "SM",
            },
            {
              src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Crect width='40' height='40' fill='%2345b7d1'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='14' font-family='system-ui'%3EAL%3C/text%3E%3C/svg%3E",
              fallback: "AL",
            },
          ]}
        />
      </div>
    </div>
  ),
};

