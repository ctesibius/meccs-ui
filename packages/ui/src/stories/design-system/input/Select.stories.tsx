import type { Meta, StoryObj } from '@storybook/react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

const meta = {
  title: 'Design System/Input/Select',
  component: Select,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A select component with single and multiple selection modes, searchable functionality, and declarative API support.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--input', '--primary', '--muted', '--muted-foreground', '--accent', '--accent-foreground'],
      spacing: ['--spacing-2', '--spacing-4'],
      typography: ['--font-size-sm'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/select.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    searchable: {
      control: 'boolean',
      description: 'Enable search functionality',
    },
    multiple: {
      control: 'boolean',
      description: 'Enable multiple selection',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the select is disabled',
    },
    open: {
      control: 'boolean',
      description: 'Controlled open state',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Default open state',
    },
    maxDisplay: {
      control: 'number',
      description: 'Maximum number of items to display as badges (only when multiple is true)',
    },
    searchPlaceholder: {
      control: 'text',
      description: 'Placeholder text for the search input (only when searchable is true)',
    },
    emptyText: {
      control: 'text',
      description: 'Text to display when no results are found (only when searchable is true)',
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select an option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
        <SelectItem value="option2">Option 2</SelectItem>
        <SelectItem value="option3">Option 3</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="option2">
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select an option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
        <SelectItem value="option2">Option 2</SelectItem>
        <SelectItem value="option3">Option 3</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Searchable: Story = {
  render: () => (
    <Select searchable options={[
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
      { value: 'date', label: 'Date' },
      { value: 'elderberry', label: 'Elderberry' },
      { value: 'fig', label: 'Fig' },
      { value: 'grape', label: 'Grape' },
    ]}>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Search fruits..." />
      </SelectTrigger>
    </Select>
  ),
};

export const MultipleSelection: Story = {
  render: () => (
    <Select multiple options={[
      { value: 'react', label: 'React' },
      { value: 'vue', label: 'Vue' },
      { value: 'angular', label: 'Angular' },
      { value: 'svelte', label: 'Svelte' },
      { value: 'next', label: 'Next.js' },
    ]} maxDisplay={2}>
      <SelectTrigger className="w-[250px]">
        <SelectValue placeholder="Select frameworks..." />
      </SelectTrigger>
    </Select>
  ),
};

export const MultipleWithManySelected: Story = {
  render: () => (
    <Select multiple defaultValue={['react', 'vue', 'angular', 'svelte']} options={[
      { value: 'react', label: 'React' },
      { value: 'vue', label: 'Vue' },
      { value: 'angular', label: 'Angular' },
      { value: 'svelte', label: 'Svelte' },
      { value: 'next', label: 'Next.js' },
    ]} maxDisplay={2}>
      <SelectTrigger className="w-[250px]">
        <SelectValue placeholder="Select frameworks..." />
      </SelectTrigger>
    </Select>
  ),
};

export const WithDisabledItems: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select an option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
        <SelectItem value="option2" disabled>Option 2 (Disabled)</SelectItem>
        <SelectItem value="option3">Option 3</SelectItem>
        <SelectItem value="option4" disabled>Option 4 (Disabled)</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select an option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="option1">Option 1</SelectItem>
        <SelectItem value="option2">Option 2</SelectItem>
        <SelectItem value="option3">Option 3</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const DeclarativeAPI: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold mb-2">Single Select</h4>
        <Select options={[
          { value: 'small', label: 'Small' },
          { value: 'medium', label: 'Medium' },
          { value: 'large', label: 'Large' },
        ]}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select size" />
          </SelectTrigger>
        </Select>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Searchable Multiple</h4>
        <Select searchable multiple options={[
          { value: 'red', label: 'Red' },
          { value: 'blue', label: 'Blue' },
          { value: 'green', label: 'Green' },
          { value: 'yellow', label: 'Yellow' },
          { value: 'purple', label: 'Purple' },
        ]} maxDisplay={3}>
          <SelectTrigger className="w-[250px]">
            <SelectValue placeholder="Select colors..." />
          </SelectTrigger>
        </Select>
      </div>
    </div>
  ),
};

export const ComposableAPI: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Choose a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry">Cherry</SelectItem>
        <SelectItem value="date">Date</SelectItem>
        <SelectItem value="elderberry">Elderberry</SelectItem>
      </SelectContent>
    </Select>
  ),
};

