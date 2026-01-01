import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TabsBlock } from '@/blocks/content/TabsBlock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockTabs } from '@/stories/mockdata';

const meta = {
  title: 'Application/TabsBlock',
  component: TabsBlock,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A reusable block component for displaying tabs with customizable variants. Supports all 12 tab styles, horizontal/vertical orientations, and multiple sizes.',
      },
    },
    designTokens: {
      colors: ['--background', '--card', '--border', '--muted', '--muted-foreground', '--foreground', '--primary'],
      spacing: ['--spacing-2', '--spacing-4', '--spacing-6'],
    },
    sourceCode: {
      component: 'packages/ui/src/blocks/content/TabsBlock.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'underline', 'enclosed', 'soft', 'solid', 'line', 'boxed', 'segmented', 'bar-top', 'bar-bottom', 'bar-left', 'bar-right'],
      description: 'Tab style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Tab size',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Tab orientation',
    },
  },
} satisfies Meta<typeof TabsBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultTabs = mockTabs;

export const Default: Story = {
  args: {
    variant: 'default',
    tabs: defaultTabs,
    defaultValue: 'account',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-12 w-full max-w-4xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Default</h3>
        <TabsBlock
          variant="default"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Underline</h3>
        <TabsBlock
          variant="underline"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Enclosed</h3>
        <TabsBlock
          variant="enclosed"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Soft</h3>
        <TabsBlock
          variant="soft"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Solid</h3>
        <TabsBlock
          variant="solid"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Line</h3>
        <TabsBlock
          variant="line"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Boxed</h3>
        <TabsBlock
          variant="boxed"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Segmented</h3>
        <TabsBlock
          variant="segmented"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Bar Top</h3>
        <TabsBlock
          variant="bar-top"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Bar Bottom</h3>
        <TabsBlock
          variant="bar-bottom"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Small</h3>
        <TabsBlock
          variant="default"
          size="sm"
          tabs={mockTabs}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Default</h3>
        <TabsBlock
          variant="default"
          size="default"
          tabs={mockTabs}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Large</h3>
        <TabsBlock
          variant="default"
          size="lg"
          tabs={mockTabs}
        />
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex gap-8 h-[400px]">
      <TabsBlock
        variant="default"
        orientation="vertical"
        tabs={mockTabs}
      />
    </div>
  ),
};

export const VerticalBarVariants: Story = {
  render: () => (
    <div className="flex gap-8 h-[400px]">
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-4">Bar Left</h3>
        <TabsBlock
          variant="bar-left"
          orientation="vertical"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold mb-4">Bar Right</h3>
        <TabsBlock
          variant="bar-right"
          orientation="vertical"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
        />
      </div>
    </div>
  ),
};

export const WithRichContent: Story = {
  render: () => (
    <TabsBlock
      variant="underline"
      tabs={[
        {
          label: 'Overview',
          value: 'overview',
          content: (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Project Overview</CardTitle>
                  <CardDescription>Summary of your project metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">1,234</div>
                      <div className="text-sm text-muted-foreground">Total Users</div>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">$12,345</div>
                      <div className="text-sm text-muted-foreground">Revenue</div>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="text-2xl font-bold">89%</div>
                      <div className="text-sm text-muted-foreground">Satisfaction</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ),
        },
        {
          label: 'Details',
          value: 'details',
          content: (
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
                <CardDescription>Detailed information about your project</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Status</span>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Created</span>
                    <span className="text-sm text-muted-foreground">January 15, 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Last Updated</span>
                    <span className="text-sm text-muted-foreground">March 20, 2024</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ),
        },
        {
          label: 'Settings',
          value: 'settings',
          content: (
            <Card>
              <CardHeader>
                <CardTitle>Project Settings</CardTitle>
                <CardDescription>Configure your project preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Adjust project settings, permissions, and integrations here.
                </p>
              </CardContent>
            </Card>
          ),
        },
      ]}
    />
  ),
};

export const Interactive: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState('tab1');

    return (
      <div className="space-y-4">
        <TabsBlock
          variant="default"
          tabs={[
            { label: 'Tab 1', value: 'tab1', content: <div className="p-4">Content for tab 1</div> },
            { label: 'Tab 2', value: 'tab2', content: <div className="p-4">Content for tab 2</div> },
            { label: 'Tab 3', value: 'tab3', content: <div className="p-4">Content for tab 3</div> },
          ]}
          defaultValue="tab1"
          onValueChange={(value) => {
            setActiveTab(value);
            console.log('Tab changed to:', value);
          }}
        />
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">
            Active tab: <span className="font-medium text-foreground">{activeTab}</span>
          </p>
        </div>
      </div>
    );
  },
};

export const Showcase: Story = {
  render: () => {
    const [activeTab, setActiveTab] = React.useState('rust');

    return (
      <div className="w-full max-w-2xl">
        {/* Layer 1: Main outer card (card color) */}
        <div className="bg-card rounded-lg p-4 shadow-lg">
          {/* Layer 2: Middle tab area (background color) */}
          <div className="bg-background rounded-lg p-4">
            {/* Tab buttons layer */}
            <div className="mb-2">
              <TabsBlock
                variant="underline"
                tabs={[
                  {
                    label: 'Javascript',
                    value: 'javascript',
                    content: null,
                  },
                  {
                    label: 'Rust',
                    value: 'rust',
                    content: null,
                  },
                ]}
                defaultValue="rust"
                onValueChange={setActiveTab}
                className="rounded-lg"
              />
            </div>
            {/* Layer 3: Content card (card color again) - offset and smaller, in front */}
            <div className="mt-4 -mx-2">
              {activeTab === 'javascript' && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                  <p className="text-foreground">
                    Javascript is weird
                  </p>
                </div>
              )}
              {activeTab === 'rust' && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                  <p className="text-foreground">
                    Rust is fast
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  },
};

export const ShowcaseWithMultipleVariants: Story = {
  render: () => {
    const [underlineTab, setUnderlineTab] = React.useState('rust');
    const [defaultTab, setDefaultTab] = React.useState('overview');
    const [enclosedTab, setEnclosedTab] = React.useState('tab1');

    return (
      <div className="space-y-8 w-full max-w-4xl">
        <div>
          <h3 className="text-lg font-semibold mb-4">Underline Variant</h3>
          {/* Layer 1: Main outer card (card color) */}
          <div className="bg-card rounded-lg p-4 shadow-lg">
            {/* Layer 2: Middle tab area (background color) */}
            <div className="bg-background rounded-lg p-4">
              {/* Tab buttons layer */}
              <div className="mb-2">
                <TabsBlock
                  variant="underline"
                  tabs={[
                    { label: 'Javascript', value: 'javascript', content: null },
                    { label: 'Rust', value: 'rust', content: null },
                  ]}
                  defaultValue="rust"
                  onValueChange={setUnderlineTab}
                />
              </div>
              {/* Layer 3: Content card (card color again) - offset and smaller */}
              <div className="mt-4 -mx-2">
                {underlineTab === 'javascript' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Javascript is weird. It's a dynamically typed language with many quirks.
                    </p>
                  </div>
                )}
                {underlineTab === 'rust' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Rust is fast. It provides memory safety without garbage collection.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Default Variant</h3>
          {/* Layer 1: Main outer card (card color) */}
          <div className="bg-card rounded-lg p-4 shadow-lg">
            {/* Layer 2: Middle tab area (background color) */}
            <div className="bg-background rounded-lg p-4">
              {/* Tab buttons layer */}
              <div className="mb-2">
                <TabsBlock
                  variant="default"
                  tabs={[
                    { label: 'Overview', value: 'overview', content: null },
                    { label: 'Details', value: 'details', content: null },
                    { label: 'Settings', value: 'settings', content: null },
                  ]}
                  defaultValue="overview"
                  onValueChange={setDefaultTab}
                />
              </div>
              {/* Layer 3: Content card (card color again) - offset and smaller */}
              <div className="mt-4 -mx-2">
                {defaultTab === 'overview' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      This is the overview content with a layered design effect.
                    </p>
                  </div>
                )}
                {defaultTab === 'details' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Detailed information goes here with the layered card design.
                    </p>
                  </div>
                )}
                {defaultTab === 'settings' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Settings panel with layered, offset card design.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Enclosed Variant</h3>
          {/* Layer 1: Main outer card (card color) */}
          <div className="bg-card rounded-lg p-4 shadow-lg">
            {/* Layer 2: Middle tab area (background color) */}
            <div className="bg-background rounded-lg p-4">
              {/* Tab buttons layer */}
              <div className="mb-2">
                <TabsBlock
                  variant="enclosed"
                  tabs={[
                    { label: 'Tab 1', value: 'tab1', content: null },
                    { label: 'Tab 2', value: 'tab2', content: null },
                  ]}
                  defaultValue="tab1"
                  onValueChange={setEnclosedTab}
                />
              </div>
              {/* Layer 3: Content card (card color again) - offset and smaller */}
              <div className="mt-4 -mx-2">
                {enclosedTab === 'tab1' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Content for tab 1 with layered card design and offset effect.
                    </p>
                  </div>
                )}
                {enclosedTab === 'tab2' && (
                  <div className="p-6 bg-card rounded-lg shadow-md border border-border">
                    <p className="text-foreground">
                      Content for tab 2 showcasing the layered design pattern.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

