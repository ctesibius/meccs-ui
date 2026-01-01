import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tree, TreeItem, TreeLabel, TreeContent } from '@/components/ui/tree';

const meta = {
  title: 'Design System/Navigation/Tree',
  component: Tree,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A pure CSS tree component for hierarchical data structures. Based on CSS-Tree reference implementation, adapted to meccs-ui design tokens and OKLCH color conventions. Hover over a node to highlight all child nodes.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tree className="w-[300px]">
      <TreeItem>
        <TreeLabel>Parent 1</TreeLabel>
      </TreeItem>
      <TreeItem>
        <TreeLabel>Parent 2</TreeLabel>
      </TreeItem>
      <TreeItem>
        <TreeLabel>Parent 3</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel>1st Child of 3</TreeLabel>
            <TreeContent>
              <TreeItem>
                <TreeLabel>1st grandchild</TreeLabel>
              </TreeItem>
              <TreeItem>
                <TreeLabel>2nd grandchild</TreeLabel>
              </TreeItem>
            </TreeContent>
          </TreeItem>
          <TreeItem>
            <TreeLabel>2nd Child of 3</TreeLabel>
          </TreeItem>
          <TreeItem>
            <TreeLabel>3rd Child of 3</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
      <TreeItem>
        <TreeLabel>Parent 4</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel>Parent 4's only child</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
    </Tree>
  ),
};

export const Simple: Story = {
  render: () => (
    <Tree className="w-[250px]">
      <TreeItem>
        <TreeLabel>Documents</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel>Projects</TreeLabel>
          </TreeItem>
          <TreeItem>
            <TreeLabel>Reports</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
      <TreeItem>
        <TreeLabel>Settings</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel>General</TreeLabel>
          </TreeItem>
          <TreeItem>
            <TreeLabel>Privacy</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
    </Tree>
  ),
};

export const WithLinks: Story = {
  render: () => (
    <Tree className="w-[300px]">
      <TreeItem>
        <TreeLabel as="a" href="#documents">
          Documents
        </TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel as="a" href="#projects">Projects</TreeLabel>
          </TreeItem>
          <TreeItem>
            <TreeLabel as="a" href="#reports">Reports</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
      <TreeItem>
        <TreeLabel as="a" href="#settings">Settings</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel as="a" href="#general">General</TreeLabel>
          </TreeItem>
          <TreeItem>
            <TreeLabel as="a" href="#privacy">Privacy</TreeLabel>
          </TreeItem>
        </TreeContent>
      </TreeItem>
    </Tree>
  ),
};

export const DeeplyNested: Story = {
  render: () => (
    <Tree className="w-[280px]">
      <TreeItem>
        <TreeLabel>Level 1</TreeLabel>
        <TreeContent>
          <TreeItem>
            <TreeLabel>Level 2</TreeLabel>
            <TreeContent>
              <TreeItem>
                <TreeLabel>Level 3</TreeLabel>
                <TreeContent>
                  <TreeItem>
                    <TreeLabel>Level 4</TreeLabel>
                    <TreeContent>
                      <TreeItem>
                        <TreeLabel>Level 5</TreeLabel>
                      </TreeItem>
                    </TreeContent>
                  </TreeItem>
                </TreeContent>
              </TreeItem>
            </TreeContent>
          </TreeItem>
        </TreeContent>
      </TreeItem>
    </Tree>
  ),
};

