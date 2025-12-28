import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from '@/components/ui/rating';

const meta = {
  title: 'Design System/Feedback/Rating',
  component: Rating,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A star rating component with half-star support and interactive/read-only modes.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    max: {
      control: { type: 'number', min: 1, max: 10 },
    },
    allowHalf: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Rating
      value={3}
      onValueChange={(value) => console.log('Rating:', value)}
    />
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm mb-2">Small</p>
        <Rating value={4} size="sm" onValueChange={() => {}} />
      </div>
      <div>
        <p className="text-sm mb-2">Medium (Default)</p>
        <Rating value={4} size="md" onValueChange={() => {}} />
      </div>
      <div>
        <p className="text-sm mb-2">Large</p>
        <Rating value={4} size="lg" onValueChange={() => {}} />
      </div>
    </div>
  ),
};

export const WithHalfStars: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm mb-2">Full Stars Only</p>
        <Rating value={3} allowHalf={false} onValueChange={() => {}} />
      </div>
      <div>
        <p className="text-sm mb-2">Half Stars Allowed</p>
        <Rating value={3.5} allowHalf={true} onValueChange={() => {}} />
      </div>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm mb-2">Read Only - 4 Stars</p>
        <Rating value={4} readOnly />
      </div>
      <div>
        <p className="text-sm mb-2">Read Only - 2.5 Stars</p>
        <Rating value={2.5} allowHalf readOnly />
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm mb-2">Disabled</p>
        <Rating value={3} disabled onValueChange={() => {}} />
      </div>
    </div>
  ),
};

export const CustomMax: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <p className="text-sm mb-2">5 Stars (Default)</p>
        <Rating value={4} max={5} onValueChange={() => {}} />
      </div>
      <div>
        <p className="text-sm mb-2">10 Stars</p>
        <Rating value={7} max={10} onValueChange={() => {}} />
      </div>
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div className="space-y-6 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Interactive Ratings</h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm mb-1">0 Stars</p>
            <Rating value={0} onValueChange={() => {}} />
          </div>
          <div>
            <p className="text-sm mb-1">2.5 Stars (Half)</p>
            <Rating value={2.5} allowHalf onValueChange={() => {}} />
          </div>
          <div>
            <p className="text-sm mb-1">5 Stars (Full)</p>
            <Rating value={5} onValueChange={() => {}} />
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Read Only Ratings</h3>
        <div className="space-y-3">
          <Rating value={1} readOnly />
          <Rating value={2.5} allowHalf readOnly />
          <Rating value={4} readOnly />
          <Rating value={5} readOnly />
        </div>
      </div>
    </div>
  ),
};

