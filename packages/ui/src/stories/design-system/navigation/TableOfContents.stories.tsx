import type { Meta, StoryObj } from '@storybook/react';
import { TableOfContents } from '@/components/ui/table-of-contents';

const meta = {
  title: 'Design System/Navigation/TableOfContents',
  component: TableOfContents,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A table of contents component for navigation through document sections with multiple visual variants including the Clerk-style circuit variant.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TableOfContents>;

export default meta;
type Story = StoryObj<typeof meta>;

const nestedItems = [
  { id: 'overview', label: 'Overview', level: 1 },
  { id: 'features', label: 'Features', level: 1 },
  { id: 'feature-1', label: 'Feature 1', level: 2 },
  { id: 'feature-2', label: 'Feature 2', level: 2 },
  { id: 'feature-2-1', label: 'Feature 2.1', level: 3 },
  { id: 'feature-2-2', label: 'Feature 2.2', level: 3 },
  { id: 'feature-3', label: 'Feature 3', level: 2 },
  { id: 'api', label: 'API', level: 1 },
  { id: 'api-auth', label: 'Authentication', level: 2 },
  { id: 'api-endpoints', label: 'Endpoints', level: 2 },
  { id: 'api-endpoints-get', label: 'GET Requests', level: 3 },
  { id: 'api-endpoints-post', label: 'POST Requests', level: 3 },
  { id: 'examples', label: 'Examples', level: 1 },
];

export const Normal: Story = {
  render: () => {
    const items = [
      { id: 'intro', label: 'Introduction', level: 1 },
      { id: 'getting-started', label: 'Getting Started', level: 1 },
      { id: 'installation', label: 'Installation', level: 2 },
      { id: 'configuration', label: 'Configuration', level: 2 },
      { id: 'usage', label: 'Usage', level: 1 },
      { id: 'examples', label: 'Examples', level: 2 },
    ];
    return <TableOfContents items={items} variant="normal" className="w-[250px]" />;
  },
};

export const WithNestedItems: Story = {
  render: () => {
    return <TableOfContents items={nestedItems} className="w-[250px]" />;
  },
};

export const CircuitVariant: Story = {
  render: () => {
    return (
      <TableOfContents
        items={nestedItems}
        variant="circuit"
        className="w-[250px]"
        title="On this page"
      />
    );
  },
};

export const AllVariants: Story = {
  render: () => {
    const items = [
      { id: 'intro', label: 'Introduction', level: 1 },
      { id: 'getting-started', label: 'Getting Started', level: 1 },
      { id: 'installation', label: 'Installation', level: 2 },
      { id: 'usage', label: 'Usage', level: 1 },
    ];
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold mb-2">Normal (Fumadocs Default)</h3>
          <TableOfContents items={items} variant="normal" className="w-[250px]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2">Circuit (Clerk Style)</h3>
          <TableOfContents items={items} variant="circuit" className="w-[250px]" title="On this page" />
        </div>
      </div>
    );
  },
};

export const StickyWithScrollableContent: Story = {
  render: () => {
    return (
      <div className="flex gap-8 h-[600px]">
        {/* Sticky TOC */}
        <div className="sticky top-4 self-start">
          <TableOfContents
            items={nestedItems}
            variant="circuit"
            className="w-[250px] max-h-[calc(100vh-2rem)]"
            title="On this page"
          />
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pr-4">
          <div className="space-y-8 max-w-3xl">
            <section id="overview" className="scroll-mt-4">
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-muted-foreground">
                This is the overview section. Scroll down to see how the TOC stays sticky while the content scrolls.
              </p>
            </section>

            <section id="features" className="scroll-mt-4">
              <h2 className="text-2xl font-bold mb-4">Features</h2>
              <section id="feature-1" className="scroll-mt-4 mt-6">
                <h3 className="text-xl font-semibold mb-2">Feature 1</h3>
                <p className="text-muted-foreground">Feature 1 content goes here.</p>
              </section>
              <section id="feature-2" className="scroll-mt-4 mt-6">
                <h3 className="text-xl font-semibold mb-2">Feature 2</h3>
                <section id="feature-2-1" className="scroll-mt-4 mt-4">
                  <h4 className="text-lg font-medium mb-2">Feature 2.1</h4>
                  <p className="text-muted-foreground">Feature 2.1 content goes here.</p>
                </section>
                <section id="feature-2-2" className="scroll-mt-4 mt-4">
                  <h4 className="text-lg font-medium mb-2">Feature 2.2</h4>
                  <p className="text-muted-foreground">Feature 2.2 content goes here.</p>
                </section>
              </section>
              <section id="feature-3" className="scroll-mt-4 mt-6">
                <h3 className="text-xl font-semibold mb-2">Feature 3</h3>
                <p className="text-muted-foreground">Feature 3 content goes here.</p>
              </section>
            </section>

            <section id="api" className="scroll-mt-4">
              <h2 className="text-2xl font-bold mb-4">API</h2>
              <section id="api-auth" className="scroll-mt-4 mt-6">
                <h3 className="text-xl font-semibold mb-2">Authentication</h3>
                <p className="text-muted-foreground">Authentication API documentation.</p>
              </section>
              <section id="api-endpoints" className="scroll-mt-4 mt-6">
                <h3 className="text-xl font-semibold mb-2">Endpoints</h3>
                <section id="api-endpoints-get" className="scroll-mt-4 mt-4">
                  <h4 className="text-lg font-medium mb-2">GET Requests</h4>
                  <p className="text-muted-foreground">GET endpoint documentation.</p>
                </section>
                <section id="api-endpoints-post" className="scroll-mt-4 mt-4">
                  <h4 className="text-lg font-medium mb-2">POST Requests</h4>
                  <p className="text-muted-foreground">POST endpoint documentation.</p>
                </section>
              </section>
            </section>

            <section id="examples" className="scroll-mt-4">
              <h2 className="text-2xl font-bold mb-4">Examples</h2>
              <p className="text-muted-foreground">
                Example usage and code samples. Notice how the TOC on the left stays sticky while you scroll through this content.
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const AutoDetect: Story = {
  render: () => {
    return (
      <div className="flex gap-8 h-[600px]">
        <div className="sticky top-4 self-start">
          <TableOfContents
            autoDetect
            variant="circuit"
            className="w-[250px] max-h-[calc(100vh-2rem)]"
            headingSelector="h2, h3, h4"
            enableScrollSpy
            title="On this page"
          />
        </div>
        <div className="flex-1 overflow-y-auto pr-4">
          <div className="space-y-8 max-w-3xl">
            <h2 id="introduction" className="text-2xl font-bold scroll-mt-4">Introduction</h2>
            <p className="text-muted-foreground">This TOC automatically detects headings from the page.</p>

            <h2 id="getting-started" className="text-2xl font-bold scroll-mt-4">Getting Started</h2>
            <h3 id="installation" className="text-xl font-semibold scroll-mt-4 mt-6">Installation</h3>
            <p className="text-muted-foreground">Installation instructions here.</p>
            <h3 id="configuration" className="text-xl font-semibold scroll-mt-4 mt-6">Configuration</h3>
            <p className="text-muted-foreground">Configuration details here.</p>

            <h2 id="usage" className="text-2xl font-bold scroll-mt-4">Usage</h2>
            <h3 id="basic-usage" className="text-xl font-semibold scroll-mt-4 mt-6">Basic Usage</h3>
            <p className="text-muted-foreground">Basic usage examples.</p>
            <h4 id="advanced-usage" className="text-lg font-medium scroll-mt-4 mt-4">Advanced Usage</h4>
            <p className="text-muted-foreground">Advanced usage patterns.</p>
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    layout: 'fullscreen',
  },
};

