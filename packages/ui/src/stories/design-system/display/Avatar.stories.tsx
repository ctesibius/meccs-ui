import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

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
      <AvatarImage src="https://via.placeholder.com/40" alt="User" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="https://via.placeholder.com/24" alt="User" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarImage src="https://via.placeholder.com/40" alt="User" />
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="https://via.placeholder.com/56" alt="User" />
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
        <AvatarImage src="https://via.placeholder.com/24" alt="User" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>
      <Avatar variant="enhanced" size="default">
        <AvatarImage src="https://via.placeholder.com/40" alt="User" />
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar variant="enhanced" size="lg">
        <AvatarImage src="https://via.placeholder.com/56" alt="User" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const WithImages: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://via.placeholder.com/40/ff6b6b/ffffff?text=U1" alt="User 1" />
        <AvatarFallback>U1</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://via.placeholder.com/40/4ecdc4/ffffff?text=U2" alt="User 2" />
        <AvatarFallback>U2</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://via.placeholder.com/40/45b7d1/ffffff?text=U3" alt="User 3" />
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
            <AvatarImage src="https://via.placeholder.com/24" alt="User" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar size="default">
            <AvatarImage src="https://via.placeholder.com/40" alt="User" />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarImage src="https://via.placeholder.com/56" alt="User" />
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Enhanced Variant</h3>
        <div className="flex items-center gap-4">
          <Avatar variant="enhanced" size="sm">
            <AvatarImage src="https://via.placeholder.com/24" alt="User" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar variant="enhanced" size="default">
            <AvatarImage src="https://via.placeholder.com/40" alt="User" />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar variant="enhanced" size="lg">
            <AvatarImage src="https://via.placeholder.com/56" alt="User" />
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  ),
};

