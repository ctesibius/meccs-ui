import type { Meta, StoryObj } from '@storybook/react';
import { Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, ToastProvider, ToastViewport } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Design System/Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A toast notification component with default and destructive variants.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive'],
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ToastProvider>
      <Toast>
        <ToastTitle>Scheduled: Catch up</ToastTitle>
        <ToastDescription>Friday, February 10, 2024 at 5:57 PM</ToastDescription>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};

export const Destructive: Story = {
  render: () => (
    <ToastProvider>
      <Toast variant="destructive">
        <ToastTitle>Error</ToastTitle>
        <ToastDescription>Your session has expired. Please log in again.</ToastDescription>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};

export const WithAction: Story = {
  render: () => (
    <ToastProvider>
      <Toast>
        <ToastTitle>Scheduled: Catch up</ToastTitle>
        <ToastDescription>Friday, February 10, 2024 at 5:57 PM</ToastDescription>
        <ToastAction altText="Undo">Undo</ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};

export const WithoutTitle: Story = {
  render: () => (
    <ToastProvider>
      <Toast>
        <ToastDescription>Your changes have been saved.</ToastDescription>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};

export const LongContent: Story = {
  render: () => (
    <ToastProvider>
      <Toast>
        <ToastTitle>Important Update</ToastTitle>
        <ToastDescription>
          This is a longer toast message that contains more detailed information.
          It can span multiple lines and provide comprehensive context about the notification.
        </ToastDescription>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <ToastProvider>
      <div className="space-y-4">
        <Toast>
          <ToastTitle>Success</ToastTitle>
          <ToastDescription>Your changes have been saved successfully.</ToastDescription>
          <ToastClose />
        </Toast>
        <Toast variant="destructive">
          <ToastTitle>Error</ToastTitle>
          <ToastDescription>Something went wrong. Please try again.</ToastDescription>
          <ToastClose />
        </Toast>
        <Toast>
          <ToastTitle>With Action</ToastTitle>
          <ToastDescription>You can perform an action on this toast.</ToastDescription>
          <ToastAction altText="Action">Action</ToastAction>
          <ToastClose />
        </Toast>
      </div>
      <ToastViewport />
    </ToastProvider>
  ),
};

