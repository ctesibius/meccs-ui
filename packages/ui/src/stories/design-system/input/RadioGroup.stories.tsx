import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Mail, Phone, MessageSquare, Video } from 'lucide-react';

const meta = {
  title: 'Design System/Input/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A radio group component with multiple variants: animated, sliding, bordered, rating-star, bar-left, and bar-right.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['animated', 'sliding', 'bordered', 'rating-star', 'bar-left', 'bar-right'],
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <RadioGroupItem value="option1">Option 1</RadioGroupItem>
      <RadioGroupItem value="option2">Option 2</RadioGroupItem>
      <RadioGroupItem value="option3">Option 3</RadioGroupItem>
    </RadioGroup>
  ),
};

export const AnimatedVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Animated (Default)</h4>
        <RadioGroup variant="animated" defaultValue="email">
          <RadioGroupItem value="email">Email</RadioGroupItem>
          <RadioGroupItem value="phone">Phone</RadioGroupItem>
          <RadioGroupItem value="sms">SMS</RadioGroupItem>
        </RadioGroup>
      </div>
    </div>
  ),
};

export const SlidingVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Sliding Indicator</h4>
        <RadioGroup variant="sliding" defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">With Icons</h4>
        <RadioGroup variant="sliding" defaultValue="email">
          <RadioGroupItem value="email">
            <Mail className="h-4 w-4" />
          </RadioGroupItem>
          <RadioGroupItem value="phone">
            <Phone className="h-4 w-4" />
          </RadioGroupItem>
          <RadioGroupItem value="message">
            <MessageSquare className="h-4 w-4" />
          </RadioGroupItem>
          <RadioGroupItem value="video">
            <Video className="h-4 w-4" />
          </RadioGroupItem>
        </RadioGroup>
      </div>
    </div>
  ),
};

export const BorderedVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Bordered</h4>
        <RadioGroup variant="bordered" defaultValue="basic">
          <RadioGroupItem value="basic">Basic Plan</RadioGroupItem>
          <RadioGroupItem value="pro">Pro Plan</RadioGroupItem>
          <RadioGroupItem value="enterprise">Enterprise Plan</RadioGroupItem>
        </RadioGroup>
      </div>
    </div>
  ),
};

export const BarLeftVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Bar Left (Vertical Bar Indicator)</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-left" defaultValue="option1">
            <RadioGroupItem value="option1">Option 1</RadioGroupItem>
            <RadioGroupItem value="option2">Option 2</RadioGroupItem>
            <RadioGroupItem value="option3">Option 3</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Bar Left with Icons</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar w-fit">
          <RadioGroup variant="bar-left" defaultValue="email">
            <RadioGroupItem value="email">
              <Mail className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="phone">
              <Phone className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="message">
              <MessageSquare className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="video">
              <Video className="h-5 w-5" />
            </RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
    </div>
  ),
};

export const BarRightVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Bar Right (Vertical Bar Indicator)</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-right" defaultValue="option1">
            <RadioGroupItem value="option1">Option 1</RadioGroupItem>
            <RadioGroupItem value="option2">Option 2</RadioGroupItem>
            <RadioGroupItem value="option3">Option 3</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Bar Right with Icons</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar w-fit">
          <RadioGroup variant="bar-right" defaultValue="email">
            <RadioGroupItem value="email">
              <Mail className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="phone">
              <Phone className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="message">
              <MessageSquare className="h-5 w-5" />
            </RadioGroupItem>
            <RadioGroupItem value="video">
              <Video className="h-5 w-5" />
            </RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
    </div>
  ),
};

export const RatingStarVariant: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Star Rating (Full Stars)</h4>
        <RadioGroup variant="rating-star" defaultValue="3" maxRating={5} allowHalf={false}>
          {/* Items are auto-generated */}
        </RadioGroup>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Star Rating (Half Stars)</h4>
        <RadioGroup variant="rating-star" defaultValue="3.5" maxRating={5} allowHalf={true}>
          {/* Items are auto-generated */}
        </RadioGroup>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">10 Star Rating</h4>
        <RadioGroup variant="rating-star" defaultValue="7" maxRating={10} allowHalf={false}>
          {/* Items are auto-generated */}
        </RadioGroup>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-2">Disabled Group</h4>
        <RadioGroup variant="animated" disabled defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
      <div>
        <h4 className="text-sm font-semibold mb-2">Individual Disabled Item</h4>
        <RadioGroup variant="animated" defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2" disabled>Option 2 (Disabled)</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8 w-full max-w-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-4">Animated Variant</h3>
        <RadioGroup variant="animated" defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Sliding Variant</h3>
        <RadioGroup variant="sliding" defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Bordered Variant</h3>
        <RadioGroup variant="bordered" defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Bar Left Variant</h3>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-left" defaultValue="option1">
            <RadioGroupItem value="option1">Option 1</RadioGroupItem>
            <RadioGroupItem value="option2">Option 2</RadioGroupItem>
            <RadioGroupItem value="option3">Option 3</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Bar Right Variant</h3>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-right" defaultValue="option1">
            <RadioGroupItem value="option1">Option 1</RadioGroupItem>
            <RadioGroupItem value="option2">Option 2</RadioGroupItem>
            <RadioGroupItem value="option3">Option 3</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Rating Star Variant</h3>
        <RadioGroup variant="rating-star" defaultValue="4" maxRating={5}>
          {/* Items are auto-generated */}
        </RadioGroup>
      </div>
    </div>
  ),
};

