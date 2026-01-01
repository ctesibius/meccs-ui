import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from '@/components/ui/scroll-area';

const meta = {
  title: 'Design System/Layout/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A scrollable area component with customizable scrollbars.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal', 'both'],
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
      <div className="space-y-2">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="text-sm">
            Item {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea orientation="horizontal" className="w-[350px] rounded-md border p-4">
      <div className="flex gap-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="flex-shrink-0 w-[200px] border rounded p-4">
            Item {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const Both: Story = {
  render: () => (
    <ScrollArea orientation="both" className="h-[200px] w-[350px] rounded-md border p-4">
      <div className="space-y-2">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="text-sm whitespace-nowrap">
            Long content item {i + 1} that might overflow horizontally
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const LongContent: Story = {
  render: () => (
    <ScrollArea className="h-[300px] w-[350px] rounded-md border p-4">
      <div className="space-y-4">
        {Array.from({ length: 50 }, (_, i) => (
          <div key={i} className="p-4 border rounded">
            <h4 className="font-semibold">Section {i + 1}</h4>
            <p className="text-sm text-muted-foreground">
              This is content for section {i + 1}. It contains multiple lines of text
              to demonstrate scrolling behavior.
            </p>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const WithFadeMask: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          ScrollArea with fade mask effect enabled by default (like TOC). The content fades out at the edges when scrolling.
        </p>
        <ScrollArea className="h-[300px] w-[350px] rounded-md border p-4">
          <div className="space-y-4">
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="p-4 border rounded">
                <h4 className="font-semibold">Section {i + 1}</h4>
                <p className="text-sm text-muted-foreground">
                  This is content for section {i + 1}. Scroll to see the fade mask effect at the top and bottom edges.
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">
          ScrollArea with fade mask disabled using <code className="text-xs bg-muted px-1 py-0.5 rounded">fadeMask={"{false}"}</code>.
        </p>
        <ScrollArea fadeMask={false} className="h-[300px] w-[350px] rounded-md border p-4">
          <div className="space-y-4">
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="p-4 border rounded">
                <h4 className="font-semibold">Section {i + 1}</h4>
                <p className="text-sm text-muted-foreground">
                  This is content for section {i + 1}. No fade mask effect here.
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  ),
};

