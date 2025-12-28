import type { Meta, StoryObj } from '@storybook/react';
import { Search } from '@/components/ui/search';

const meta = {
  title: 'Design System/Input/Search',
  component: Search,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A search input component with default and expandable variants, featuring a clear button.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'expandable'],
    },
    showClearButton: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px]">
      <Search placeholder="Search..." />
    </div>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="w-[350px]">
      <Search defaultValue="Search query" placeholder="Search..." />
    </div>
  ),
};

export const WithoutClearButton: Story = {
  render: () => (
    <div className="w-[350px]">
      <Search showClearButton={false} placeholder="Search..." />
    </div>
  ),
};

export const ExpandableVariant: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Collapsed (Default)</h4>
        <Search variant="expandable" defaultExpanded={false} placeholder="Search..." />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Expanded</h4>
        <Search variant="expandable" defaultExpanded={true} placeholder="Search..." />
      </div>
    </div>
  ),
};

export const ExpandableWithValue: Story = {
  render: () => (
    <div>
      <Search variant="expandable" defaultExpanded={true} defaultValue="Search query" placeholder="Search..." />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Default Variant</h4>
        <Search disabled placeholder="Search..." />
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Expandable Variant</h4>
        <Search variant="expandable" disabled defaultExpanded={true} placeholder="Search..." />
      </div>
    </div>
  ),
};

export const CustomPlaceholder: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <Search placeholder="Search products..." />
      <Search placeholder="Search users..." />
      <Search placeholder="Type to search..." />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Default Variant</h3>
        <div className="space-y-4">
          <Search placeholder="Search..." />
          <Search defaultValue="Sample query" placeholder="Search..." />
          <Search showClearButton={false} placeholder="Search..." />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Expandable Variant</h3>
        <div className="space-y-4">
          <Search variant="expandable" defaultExpanded={false} placeholder="Search..." />
          <Search variant="expandable" defaultExpanded={true} placeholder="Search..." />
          <Search variant="expandable" defaultExpanded={true} defaultValue="Query" placeholder="Search..." />
        </div>
      </div>
    </div>
  ),
};

