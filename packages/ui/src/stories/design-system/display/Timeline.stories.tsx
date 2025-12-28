import type { Meta, StoryObj } from '@storybook/react';
import { Timeline, TimelineItem } from '@/components/ui/timeline';
import { CheckCircle2, Clock, AlertCircle, XCircle } from 'lucide-react';

const meta = {
  title: 'Design System/Display/Timeline',
  component: Timeline,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A timeline component for displaying events and activities in chronological order.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Timeline>
      <TimelineItem
        title="Order placed"
        description="Your order has been placed successfully"
        timestamp="2 hours ago"
        icon={<CheckCircle2 className="h-4 w-4" />}
        variant="success"
      />
      <TimelineItem
        title="Order confirmed"
        description="Your order has been confirmed"
        timestamp="1 hour ago"
        icon={<CheckCircle2 className="h-4 w-4" />}
        variant="success"
      />
      <TimelineItem
        title="Order shipped"
        description="Your order is on the way"
        timestamp="30 minutes ago"
        icon={<Clock className="h-4 w-4" />}
        variant="primary"
        isLast
      />
    </Timeline>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <Timeline>
      <TimelineItem
        title="Default"
        description="Default variant"
        timestamp="Now"
        variant="default"
      />
      <TimelineItem
        title="Primary"
        description="Primary variant"
        timestamp="Now"
        variant="primary"
      />
      <TimelineItem
        title="Success"
        description="Success variant"
        timestamp="Now"
        variant="success"
      />
      <TimelineItem
        title="Warning"
        description="Warning variant"
        timestamp="Now"
        variant="warning"
      />
      <TimelineItem
        title="Destructive"
        description="Destructive variant"
        timestamp="Now"
        variant="destructive"
        isLast
      />
    </Timeline>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Timeline>
      <TimelineItem
        title="Completed"
        description="Task completed successfully"
        timestamp="2 hours ago"
        icon={<CheckCircle2 className="h-4 w-4" />}
        variant="success"
      />
      <TimelineItem
        title="In Progress"
        description="Task is currently in progress"
        timestamp="1 hour ago"
        icon={<Clock className="h-4 w-4" />}
        variant="primary"
      />
      <TimelineItem
        title="Warning"
        description="Task has a warning"
        timestamp="30 minutes ago"
        icon={<AlertCircle className="h-4 w-4" />}
        variant="warning"
      />
      <TimelineItem
        title="Failed"
        description="Task failed to complete"
        timestamp="10 minutes ago"
        icon={<XCircle className="h-4 w-4" />}
        variant="destructive"
        isLast
      />
    </Timeline>
  ),
};

