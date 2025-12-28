import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '@/components/ui/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';

const meta = {
  title: 'Design System/Data/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A data table component with sorting, filtering, and pagination.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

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

const columns: ColumnDef<Payment>[] = [
  {
    accessorKey: 'email',
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
];

export const Default: Story = {
  render: () => <DataTable columns={columns} data={data} />,
};

export const WithPagination: Story = {
  render: () => <DataTable columns={columns} data={data} enablePagination />,
};

export const WithFiltering: Story = {
  render: () => <DataTable columns={columns} data={data} enableFiltering />,
};

