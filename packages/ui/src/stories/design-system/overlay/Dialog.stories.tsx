import type { Meta, StoryObj } from '@storybook/react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const meta = {
  title: 'Design System/Overlay/Dialog',
  component: Dialog,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A modal dialog component for displaying content in an overlay.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--card', '--card-foreground', '--muted-foreground', '--primary', '--destructive'],
      spacing: ['--spacing-4', '--spacing-6'],
      typography: ['--font-size-sm', '--font-size-base', '--font-weight-medium', '--font-weight-semibold'],
    },
    sourceCode: {
      component: 'packages/ui/src/components/ui/dialog.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controlled open state',
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Default open state',
    },
    modal: {
      control: 'boolean',
      description: 'Whether the dialog is modal (blocks interaction with rest of page)',
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your account
            and remove your data from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Simple: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Simple Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Simple Dialog</DialogTitle>
          <DialogDescription>
            This is a simple dialog with minimal content.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Long Content Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms and Conditions</DialogTitle>
          <DialogDescription className="max-h-[300px] overflow-y-auto">
            <p className="mb-4">
              By using this service, you agree to the following terms and conditions:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>You must be at least 18 years old to use this service.</li>
              <li>You agree to provide accurate and truthful information.</li>
              <li>You will not use this service for any illegal purposes.</li>
              <li>We reserve the right to terminate your account at any time.</li>
              <li>Your data will be handled according to our privacy policy.</li>
            </ul>
            <p>
              Please read these terms carefully before proceeding.
            </p>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Decline</Button>
          <Button>Accept</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

