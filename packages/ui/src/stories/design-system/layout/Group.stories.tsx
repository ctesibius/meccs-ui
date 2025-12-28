import type { Meta, StoryObj } from '@storybook/react';
import { Group, GroupItem, GroupSeparator } from '@/components/ui/group';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Design System/Layout/Group',
  component: Group,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A group component for visually connecting related buttons or controls.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Group>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Group>
      <GroupItem>
        <Button variant="outline">Left</Button>
      </GroupItem>
      <GroupItem>
        <Button variant="outline">Center</Button>
      </GroupItem>
      <GroupItem>
        <Button variant="outline">Right</Button>
      </GroupItem>
    </Group>
  ),
};

export const WithSeparators: Story = {
  render: () => (
    <Group>
      <GroupItem>
        <Button variant="outline">One</Button>
      </GroupItem>
      <GroupSeparator />
      <GroupItem>
        <Button variant="outline">Two</Button>
      </GroupItem>
      <GroupSeparator />
      <GroupItem>
        <Button variant="outline">Three</Button>
      </GroupItem>
    </Group>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Group className="flex-col">
      <GroupItem>
        <Button variant="outline" className="w-full">Top</Button>
      </GroupItem>
      <GroupItem>
        <Button variant="outline" className="w-full">Middle</Button>
      </GroupItem>
      <GroupItem>
        <Button variant="outline" className="w-full">Bottom</Button>
      </GroupItem>
    </Group>
  ),
};

