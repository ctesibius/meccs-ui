import type { Meta, StoryObj } from '@storybook/react';
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from '@/components/ui/number-field';
import { Label } from '@/components/ui/label';

const meta = {
  title: 'Design System/Input/NumberField',
  component: NumberField,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A number input component with increment and decrement buttons.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
  },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <NumberField>
      <Label htmlFor="quantity">Quantity</Label>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput id="quantity" type="number" defaultValue="1" min="0" max="100" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField>
        <Label htmlFor="quantity1">Quantity: 5</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="quantity1" type="number" defaultValue="5" min="0" max="100" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField>
        <Label htmlFor="quantity2">Quantity: 10</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="quantity2" type="number" defaultValue="10" min="0" max="100" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField size="sm">
        <Label htmlFor="small">Small</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="small" type="number" defaultValue="1" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField size="default">
        <Label htmlFor="default">Default</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="default" type="number" defaultValue="1" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField size="lg">
        <Label htmlFor="large">Large</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="large" type="number" defaultValue="1" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

export const WithMinMax: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField>
        <Label htmlFor="age">Age (18-100)</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="age" type="number" defaultValue="25" min="18" max="100" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField>
        <Label htmlFor="temperature">Temperature (0-100)</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="temperature" type="number" defaultValue="20" min="0" max="100" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

export const WithStep: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField>
        <Label htmlFor="step1">Step: 1</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="step1" type="number" defaultValue="0" step="1" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField>
        <Label htmlFor="step5">Step: 5</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="step5" type="number" defaultValue="0" step="5" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField>
        <Label htmlFor="step10">Step: 10</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="step10" type="number" defaultValue="0" step="10" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField>
        <Label htmlFor="disabled">Disabled</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement disabled />
          <NumberFieldInput id="disabled" type="number" defaultValue="5" disabled />
          <NumberFieldIncrement disabled />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

export const MultipleFields: Story = {
  render: () => (
    <div className="space-y-4 w-[300px]">
      <NumberField>
        <Label htmlFor="quantity">Quantity</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="quantity" type="number" defaultValue="1" min="0" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField>
        <Label htmlFor="price">Price ($)</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput id="price" type="number" defaultValue="0" min="0" step="0.01" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  ),
};

