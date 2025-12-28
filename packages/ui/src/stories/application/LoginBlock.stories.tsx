import type { Meta, StoryObj } from '@storybook/react';
import { LoginBlock } from '@/blocks/auth/LoginBlock';

const meta = {
  title: 'Application/LoginBlock',
  component: LoginBlock,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A complete login page block with form, styling, and layout.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LoginBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <LoginBlock />,
};

export const CustomTitle: Story = {
  render: () => (
    <LoginBlock
      title="Sign in to your account"
      description="Enter your credentials to access your dashboard"
    />
  ),
};

export const WithLogo: Story = {
  render: () => (
    <LoginBlock
      logo={
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl">
          M
        </div>
      }
    />
  ),
};

