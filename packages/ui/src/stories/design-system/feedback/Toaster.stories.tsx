import type { Meta, StoryObj } from '@storybook/react';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Design System/Feedback/Toaster',
  component: Toaster,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A toast provider component that displays toast notifications.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const { toast } = useToast();
    return (
      <Button
        onClick={() =>
          toast({
            title: 'Scheduled: Catch up',
            description: 'Friday, February 10, 2023 at 5:57 PM',
          })
        }
      >
        Show Toast
      </Button>
    );
  },
};

export const WithAction: Story = {
  render: () => {
    const { toast } = useToast();
    return (
      <Button
        onClick={() =>
          toast({
            title: 'Uh oh! Something went wrong.',
            description: 'There was a problem with your request.',
            action: <Button variant="outline">Try again</Button>,
          })
        }
      >
        Show Toast with Action
      </Button>
    );
  },
};

export const Destructive: Story = {
  render: () => {
    const { toast } = useToast();
    return (
      <Button
        variant="destructive"
        onClick={() =>
          toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'There was a problem with your request.',
          })
        }
      >
        Show Destructive Toast
      </Button>
    );
  },
};

export const AllVariants: Story = {
  render: () => {
    const { toast } = useToast();
    return (
      <div className="flex flex-col gap-4">
        <Button
          onClick={() =>
            toast({
              title: 'Default Notification',
              description: 'This is a standard informational message.',
            })
          }
        >
          Default Toast
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: 'Action Required',
              description: 'Please review the pending items.',
              action: <Button variant="outline">Review</Button>,
            })
          }
        >
          Toast with Action
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            toast({
              variant: 'destructive',
              title: 'Error!',
              description: 'Failed to save changes. Please try again.',
            })
          }
        >
          Destructive Toast
        </Button>
      </div>
    );
  },
};

