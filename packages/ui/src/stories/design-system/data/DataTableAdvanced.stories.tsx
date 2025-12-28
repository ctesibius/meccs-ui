import type { Meta, StoryObj } from '@storybook/react';
import { DataTableAdvanced, AdvancedColumnDef } from '@/components/ui/data-table-advanced';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';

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
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTableAdvanced>;

export default meta;
type Story = StoryObj<typeof meta>;

type Payment = {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
};

const data: Payment[] = [
  { id: '1', amount: 100, status: 'pending', email: 'user1@example.com' },
  { id: '2', amount: 200, status: 'processing', email: 'user2@example.com' },
  { id: '3', amount: 300, status: 'success', email: 'user3@example.com' },
  { id: '4', amount: 400, status: 'failed', email: 'user4@example.com' },
];

const columns: AdvancedColumnDef<Payment>[] = [
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    format: 'currency',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
];

export const Default: Story = {
  render: () => <DataTableAdvanced columns={columns} data={data} />,
};

export const WithColumnResizing: Story = {
  render: () => <DataTableAdvanced columns={columns} data={data} enableColumnResizing />,
};

export const WithExport: Story = {
  render: () => <DataTableAdvanced columns={columns} data={data} enableExport exportFileName="payments" />,
};

export const WithRowActions: Story = {
  render: () => (
    <DataTableAdvanced
      columns={columns}
      data={data}
      enableRowActions
      rowActions={[
        { id: 'edit', label: 'Edit', onClick: (row) => alert(`Edit ${row.email}`) },
        { id: 'delete', label: 'Delete', variant: 'destructive', onClick: (row) => alert(`Delete ${row.email}`) },
      ]}
    />
  ),
};

