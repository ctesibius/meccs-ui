import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

const meta = {
  title: 'Design System/Layout/Card',
  component: Card,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A structured card component with header, content, and footer sections. Use this as a building block for creating more complex card layouts in blocks.',
      },
    },
    designTokens: {
      colors: ['--card', '--card-foreground', '--border', '--background', '--foreground', '--muted-foreground'],
      spacing: ['--spacing-4', '--spacing-6'],
      typography: ['--font-size-sm', '--font-size-base', '--font-weight-medium', '--font-weight-semibold'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/card.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card description goes here</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is the main content area of the card.</p>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">Footer content</p>
      </CardFooter>
    </Card>
  ),
};

export const HeaderOnly: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Header Only</CardTitle>
        <CardDescription>This card only has a header section.</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const ContentOnly: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardContent className="pt-6">
        <p>This is a simple card with just content, no explicit header or footer.</p>
      </CardContent>
    </Card>
  ),
};

export const HeaderAndContent: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Header and Content</CardTitle>
        <CardDescription>Card with header and content sections.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Main content area of the card.</p>
      </CardContent>
    </Card>
  ),
};

export const ContentAndFooter: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardContent className="pt-6">
        <p>Content before the footer.</p>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">Footer content</p>
      </CardFooter>
    </Card>
  ),
};

export const AllSections: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Complete Card</CardTitle>
        <CardDescription>Card with all sections: header, content, and footer.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is the main content area of the card. You can put any React children here.</p>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">Footer section for additional information or actions.</p>
      </CardFooter>
    </Card>
  ),
};

export const ShadowVariants: Story = {
  render: () => (
    <div className="w-[350px] space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Default (shadow-sm)</h3>
        <Card>
          <CardHeader>
            <CardTitle>Small Shadow</CardTitle>
            <CardDescription>Default shadow-sm styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This card uses the default shadow-sm.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Medium Shadow</h3>
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Medium Shadow</CardTitle>
            <CardDescription>shadow-md styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This card uses shadow-md for more depth.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Large Shadow</h3>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Large Shadow</CardTitle>
            <CardDescription>shadow-lg styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This card uses shadow-lg for prominent elevation.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Extra Large Shadow</h3>
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Extra Large Shadow</CardTitle>
            <CardDescription>shadow-xl styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This card uses shadow-xl for maximum elevation.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">No Shadow</h3>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>No Shadow</CardTitle>
            <CardDescription>shadow-none styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This card has no shadow for a flat appearance.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  ),
};

export const BorderRadiusVariants: Story = {
  render: () => (
    <div className="w-[350px] space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Default (rounded-lg)</h3>
        <Card>
          <CardHeader>
            <CardTitle>Default Radius</CardTitle>
            <CardDescription>rounded-lg (0.5rem)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Default border radius styling.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Small Radius</h3>
        <Card className="rounded-sm">
          <CardHeader>
            <CardTitle>Small Radius</CardTitle>
            <CardDescription>rounded-sm (0.25rem)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Smaller border radius for tighter corners.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Medium Radius</h3>
        <Card className="rounded-md">
          <CardHeader>
            <CardTitle>Medium Radius</CardTitle>
            <CardDescription>rounded-md (0.5rem)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Medium border radius.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Large Radius</h3>
        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle>Large Radius</CardTitle>
            <CardDescription>rounded-xl (1rem)</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Larger border radius for softer corners.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  ),
};

export const BorderVariants: Story = {
  render: () => (
    <div className="w-[350px] space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Default Border</h3>
        <Card>
          <CardHeader>
            <CardTitle>Default Border</CardTitle>
            <CardDescription>border border-border</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Default border styling using --border CSS variable.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Thick Border</h3>
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Thick Border</CardTitle>
            <CardDescription>border-2 styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Thicker border for more emphasis.</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">No Border</h3>
        <Card className="border-0">
          <CardHeader>
            <CardTitle>No Border</CardTitle>
            <CardDescription>border-0 styling</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Card without border for seamless appearance.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  ),
};

export const MultipleCards: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-6xl">
      <Card>
        <CardHeader>
          <CardTitle>Card 1</CardTitle>
          <CardDescription>First card example</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for first card</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Card 2</CardTitle>
          <CardDescription>Second card example</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for second card</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Card 3</CardTitle>
          <CardDescription>Third card example</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Content for third card</p>
        </CardContent>
      </Card>
    </div>
  ),
};
