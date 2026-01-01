import type { Meta, StoryObj } from '@storybook/react';
import { DataTableAdvanced } from '@/components/ui/data-table-advanced';
import { mockPayments, mockTableColumnsAdvanced, type Payment } from '@/stories/mockdata';

const meta = {
  title: 'Design System/Data/DataTableAdvanced',
  component: DataTableAdvanced,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'An advanced data table component with column resizing, reordering, export, and more.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--muted', '--muted-foreground', '--primary', '--destructive'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/data-table-advanced.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTableAdvanced>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DataTableAdvanced columns={mockTableColumnsAdvanced} data={mockPayments} />,
};

export const WithColumnResizing: Story = {
  render: () => <DataTableAdvanced columns={mockTableColumnsAdvanced} data={mockPayments} enableColumnResizing />,
};

export const WithExport: Story = {
  render: () => <DataTableAdvanced columns={mockTableColumnsAdvanced} data={mockPayments} enableExport exportFileName="payments" />,
};

export const WithRowActions: Story = {
  render: () => (
    <DataTableAdvanced
      columns={mockTableColumnsAdvanced}
      data={mockPayments}
      enableRowActions
      rowActions={[
        { id: 'edit', label: 'Edit', onClick: (row) => alert(`Edit ${row.email}`) },
        { id: 'delete', label: 'Delete', variant: 'destructive', onClick: (row) => alert(`Delete ${row.email}`) },
      ]}
    />
  ),
};

