import type { Meta, StoryObj } from '@storybook/react';
import { TableOfContents } from '@/components/ui/table-of-contents';

const meta = {
  title: 'Design System/Navigation/TableOfContents',
  component: TableOfContents,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A table of contents component for navigation through document sections.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const items = [
      { id: 'intro', label: 'Introduction', level: 1 },
      { id: 'getting-started', label: 'Getting Started', level: 1 },
      { id: 'installation', label: 'Installation', level: 2 },
      { id: 'configuration', label: 'Configuration', level: 2 },
      { id: 'usage', label: 'Usage', level: 1 },
      { id: 'examples', label: 'Examples', level: 2 },
    ];
    return <TableOfContents items={items} className="w-[250px]" />;
  },
};

export const WithNestedItems: Story = {
  render: () => {
    const items = [
      { id: 'overview', label: 'Overview', level: 1 },
      { id: 'features', label: 'Features', level: 1 },
      { id: 'feature-1', label: 'Feature 1', level: 2 },
      { id: 'feature-2', label: 'Feature 2', level: 2 },
      { id: 'feature-2-1', label: 'Feature 2.1', level: 3 },
      { id: 'feature-2-2', label: 'Feature 2.2', level: 3 },
      { id: 'api', label: 'API', level: 1 },
    ];
    return <TableOfContents items={items} className="w-[250px]" />;
  },
};

export const AllVariants: Story = {
  render: () => {
    const items = [
      { id: 'intro', label: 'Introduction', level: 1 },
      { id: 'getting-started', label: 'Getting Started', level: 1 },
      { id: 'usage', label: 'Usage', level: 1 },
    ];
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold mb-2">Default</h3>
          <TableOfContents items={items} variant="default" className="w-[250px]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2">Circuit</h3>
          <TableOfContents items={items} variant="circuit" className="w-[250px]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2">Progress</h3>
          <TableOfContents items={items} variant="progress" className="w-[250px]" />
        </div>
      </div>
    );
  },
};

