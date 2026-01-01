import type { Meta, StoryObj } from '@storybook/react';
import { Files, File, Folder } from '@/components/ui/files';

const meta = {
  title: 'Design System/Data/Files',
  component: Files,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A file structure component for displaying file and folder hierarchies. Based on fumadocs Files component, adapted to meccs-ui design tokens.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Files>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Files>
      <Folder name="app" defaultOpen>
        <File name="layout.tsx" />
        <File name="page.tsx" />
        <File name="global.css" />
      </Folder>
      <Folder name="components">
        <File name="button.tsx" />
        <File name="tabs.tsx" />
        <File name="dialog.tsx" />
      </Folder>
      <File name="package.json" />
    </Files>
  ),
};

export const NestedFolders: Story = {
  render: () => (
    <Files>
      <Folder name="src" defaultOpen>
        <Folder name="components" defaultOpen>
          <File name="Button.tsx" />
          <File name="Card.tsx" />
          <Folder name="forms">
            <File name="Input.tsx" />
            <File name="Select.tsx" />
          </Folder>
        </Folder>
        <Folder name="utils">
          <File name="helpers.ts" />
          <File name="constants.ts" />
        </Folder>
        <File name="index.ts" />
      </Folder>
      <File name="package.json" />
      <File name="tsconfig.json" />
    </Files>
  ),
};

export const DeeplyNested: Story = {
  render: () => (
    <Files>
      <Folder name="project" defaultOpen>
        <Folder name="packages" defaultOpen>
          <Folder name="ui" defaultOpen>
            <Folder name="src" defaultOpen>
              <Folder name="components" defaultOpen>
                <File name="button.tsx" />
                <File name="input.tsx" />
              </Folder>
              <File name="index.ts" />
            </Folder>
            <File name="package.json" />
          </Folder>
        </Folder>
        <File name="README.md" />
      </Folder>
    </Files>
  ),
};

export const AllClosed: Story = {
  render: () => (
    <Files>
      <Folder name="app">
        <File name="layout.tsx" />
        <File name="page.tsx" />
      </Folder>
      <Folder name="components">
        <File name="button.tsx" />
        <File name="tabs.tsx" />
      </Folder>
      <File name="package.json" />
    </Files>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-2">Default</h3>
        <Files variant="default">
          <Folder name="app" defaultOpen>
            <File name="layout.tsx" />
            <File name="page.tsx" />
          </Folder>
        </Files>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Minimal</h3>
        <Files variant="minimal">
          <Folder name="app" variant="minimal" defaultOpen>
            <File name="layout.tsx" variant="minimal" />
            <File name="page.tsx" variant="minimal" />
          </Folder>
        </Files>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Bordered</h3>
        <Files variant="bordered">
          <Folder name="app" variant="bordered" defaultOpen>
            <File name="layout.tsx" variant="bordered" />
            <File name="page.tsx" variant="bordered" />
          </Folder>
        </Files>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Flat</h3>
        <Files variant="flat">
          <Folder name="app" variant="flat" defaultOpen>
            <File name="layout.tsx" variant="flat" />
            <File name="page.tsx" variant="flat" />
          </Folder>
        </Files>
      </div>
    </div>
  ),
};

