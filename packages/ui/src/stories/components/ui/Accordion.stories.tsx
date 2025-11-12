import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { FileText, Folder, Settings } from 'lucide-react';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A vertically stacked set of interactive headings that each reveal a section of content.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
      description: 'Whether single or multiple items can be open',
    },
    variant: {
      control: 'select',
      options: ['default', 'ghost', 'contained', 'flat', 'divider', 'tree'],
      description: 'Visual style variant',
    },
    indicatorType: {
      control: 'select',
      options: ['chevron', 'plus-minus'],
      description: 'Type of indicator icon',
    },
    indicatorPosition: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Position of indicator icon',
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-[400px]">
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1-1">
              <AccordionTrigger>ARIA Standards</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern with proper ARIA attributes.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-1-2">
              <AccordionTrigger>Keyboard Navigation</AccordionTrigger>
              <AccordionContent>
                Full keyboard support with arrow keys, Enter, and Space for interaction.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it styled?</AccordionTrigger>
        <AccordionContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-2-1">
              <AccordionTrigger>Design System</AccordionTrigger>
              <AccordionContent>
                Yes. It comes with default styles that match the other components aesthetic.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2-2">
              <AccordionTrigger>Customization</AccordionTrigger>
              <AccordionContent>
                You can customize colors, spacing, and variants to match your brand.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-3-1">
              <AccordionTrigger>Animation Types</AccordionTrigger>
              <AccordionContent>
                Yes. It's animated by default with smooth expand/collapse transitions.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3-2">
              <AccordionTrigger>Performance</AccordionTrigger>
              <AccordionContent>
                Animations are hardware-accelerated for smooth performance.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple" className="w-[400px]">
      <AccordionItem value="item-1">
        <AccordionTrigger>Item 1</AccordionTrigger>
        <AccordionContent>Content for item 1</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Item 2</AccordionTrigger>
        <AccordionContent>Content for item 2</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Item 3</AccordionTrigger>
        <AccordionContent>Content for item 3</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-8 w-[400px]">
      <div>
        <h3 className="text-sm font-semibold mb-2">Default</h3>
        <Accordion type="single" variant="default">
          <AccordionItem value="item-1">
            <AccordionTrigger>Default Variant</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Ghost</h3>
        <Accordion type="single" variant="ghost">
          <AccordionItem value="item-2">
            <AccordionTrigger>Ghost Variant</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Contained</h3>
        <Accordion type="single" variant="contained">
          <AccordionItem value="item-3">
            <AccordionTrigger>Contained Variant</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Flat</h3>
        <Accordion type="single" variant="flat">
          <AccordionItem value="item-4">
            <AccordionTrigger>Flat Variant</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Divider</h3>
        <Accordion type="single" variant="divider">
          <AccordionItem value="item-5">
            <AccordionTrigger>Divider Variant</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  ),
};

export const IndicatorTypes: Story = {
  render: () => (
    <div className="space-y-8 w-[400px]">
      <div>
        <h3 className="text-sm font-semibold mb-2">Chevron (Right)</h3>
        <Accordion type="single" indicatorType="chevron" indicatorPosition="right">
          <AccordionItem value="item-1">
            <AccordionTrigger>Chevron Right</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Chevron (Left)</h3>
        <Accordion type="single" indicatorType="chevron" indicatorPosition="left">
          <AccordionItem value="item-2">
            <AccordionTrigger>Chevron Left</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Plus/Minus</h3>
        <Accordion type="single" indicatorType="plus-minus">
          <AccordionItem value="item-3">
            <AccordionTrigger>Plus/Minus</AccordionTrigger>
            <AccordionContent>Content here</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Accordion type="single" collapsible className="w-[400px]" showIcon>
      <AccordionItem value="item-1">
        <AccordionTrigger icon={Folder}>Documents</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Document.pdf</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Spreadsheet.xlsx</span>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger icon={Settings}>Settings</AccordionTrigger>
        <AccordionContent>Settings content here</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const TreeVariant: Story = {
  args: {
    type: "single",
    variant: "tree",
    indicatorPosition: "left",
    indicatorType: "plus-minus"
  },

  render: () => (
    <Accordion type="single" variant="tree" className="w-[400px] max-h-[600px] overflow-auto">
      <AccordionItem value="parent-1">
        <AccordionTrigger>Parent Item</AccordionTrigger>
        <AccordionContent>
          <Accordion type="single" variant="tree">
            <AccordionItem value="child-1">
              <AccordionTrigger>Child Item 1</AccordionTrigger>
              <AccordionContent>Child content 1</AccordionContent>
            </AccordionItem>
            <AccordionItem value="child-2">
              <AccordionTrigger>Child Item 2</AccordionTrigger>
              <AccordionContent>Child content 2</AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
};

