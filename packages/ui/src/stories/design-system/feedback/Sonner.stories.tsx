import type { Meta, StoryObj } from '@storybook/react';
import { SonnerToaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Design System/Feedback/Sonner',
  component: SonnerToaster,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A toast notification component using Sonner library.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <SonnerToaster />
      </>
    ),
  ],
} satisfies Meta<typeof SonnerToaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Button onClick={() => toast('Event has been created')}>
      Show Toast
    </Button>
  ),
};

export const Success: Story = {
  render: () => (
    <Button onClick={() => toast.success('Profile updated successfully!')}>
      Show Success Toast
    </Button>
  ),
};

export const Error: Story = {
  render: () => (
    <Button variant="destructive" onClick={() => toast.error('Failed to save changes')}>
      Show Error Toast
    </Button>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('Event has been created', {
          description: 'Friday, February 10, 2023 at 5:57 PM',
        })
      }
    >
      Show Toast with Description
    </Button>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Button
      onClick={() =>
        toast('Event has been created', {
          action: {
            label: 'Undo',
            onClick: () => console.log('Undo'),
          },
        })
      }
    >
      Show Toast with Action
    </Button>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Button onClick={() => toast('Default toast message')}>Default</Button>
      <Button variant="success" onClick={() => toast.success('Success message')}>
        Success
      </Button>
      <Button variant="destructive" onClick={() => toast.error('Error message')}>
        Error
      </Button>
      <Button variant="warning" onClick={() => toast.warning('Warning message')}>
        Warning
      </Button>
      <Button variant="info" onClick={() => toast.info('Info message')}>
        Info
      </Button>
      <Button
        onClick={() =>
          toast('Toast with description', {
            description: 'This is a longer description that provides more context.',
          })
        }
      >
        With Description
      </Button>
    </div>
  ),
};

