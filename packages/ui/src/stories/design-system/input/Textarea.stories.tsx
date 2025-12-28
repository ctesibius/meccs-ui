import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Design System/Input/Textarea',
  component: Textarea,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A multi-line text input component for longer text entries.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Enter your message here..." />
    </div>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label>With Value</Label>
      <Textarea defaultValue="This is a pre-filled textarea with some content." />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label>Disabled</Label>
      <Textarea disabled placeholder="This textarea is disabled" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Default Height</Label>
        <Textarea placeholder="Default min-height (80px)" />
      </div>
      <div className="space-y-2">
        <Label>Custom Height</Label>
        <Textarea className="min-h-[120px]" placeholder="Custom min-height (120px)" />
      </div>
      <div className="space-y-2">
        <Label>Large Height</Label>
        <Textarea className="min-h-[200px]" placeholder="Large min-height (200px)" />
      </div>
    </div>
  ),
};

export const WithRows: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>3 Rows</Label>
        <Textarea rows={3} placeholder="3 rows textarea" />
      </div>
      <div className="space-y-2">
        <Label>5 Rows</Label>
        <Textarea rows={5} placeholder="5 rows textarea" />
      </div>
      <div className="space-y-2">
        <Label>10 Rows</Label>
        <Textarea rows={10} placeholder="10 rows textarea" />
      </div>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div className="w-[350px] space-y-2">
      <Label>Read Only</Label>
      <Textarea readOnly defaultValue="This textarea is read-only. You can select and copy the text but cannot edit it." />
    </div>
  ),
};

export const Resizable: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div className="space-y-2">
        <Label>Resizable (Default)</Label>
        <Textarea placeholder="This textarea can be resized by dragging the bottom-right corner" />
      </div>
      <div className="space-y-2">
        <Label>Non-resizable</Label>
        <Textarea className="resize-none" placeholder="This textarea cannot be resized" />
      </div>
    </div>
  ),
};

