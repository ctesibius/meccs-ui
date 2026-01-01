import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '@/components/ui/data-table';
import { mockPayments, mockTableColumns, type Payment } from '@/stories/mockdata';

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
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--muted', '--muted-foreground', '--primary'],
      spacing: ['--spacing-2', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/data-table.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <DataTable columns={mockTableColumns} data={mockPayments} />,
};

export const WithPagination: Story = {
  render: () => <DataTable columns={mockTableColumns} data={mockPayments} enablePagination />,
};

export const WithFiltering: Story = {
  render: () => <DataTable columns={mockTableColumns} data={mockPayments} enableFiltering />,
};

