import type { Meta, StoryObj } from '@storybook/react';
import { FileUpload } from '@/components/ui/file-upload';

const meta = {
  title: 'Design System/Input/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A drag-and-drop file upload component with file type validation, size limits, and preview thumbnails.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    showPreview: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload onFilesChange={(files) => console.log('Files:', files)} />
    </div>
  ),
};

export const ImageOnly: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        accept="image/*"
        onFilesChange={(files) => console.log('Images:', files)}
        showPreview={true}
      />
    </div>
  ),
};

export const PDFOnly: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        accept=".pdf"
        onFilesChange={(files) => console.log('PDFs:', files)}
        showPreview={false}
      />
    </div>
  ),
};

export const WithMaxSize: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        maxSize={5 * 1024 * 1024} // 5MB
        onFilesChange={(files) => console.log('Files:', files)}
      />
    </div>
  ),
};

export const WithMaxFiles: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        maxFiles={3}
        onFilesChange={(files) => console.log('Files:', files)}
      />
    </div>
  ),
};

export const WithoutPreview: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        showPreview={false}
        onFilesChange={(files) => console.log('Files:', files)}
      />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        disabled
        onFilesChange={(files) => console.log('Files:', files)}
      />
    </div>
  ),
};

export const MultipleTypes: Story = {
  render: () => (
    <div className="w-[500px]">
      <FileUpload
        accept="image/*,.pdf,.doc,.docx"
        onFilesChange={(files) => console.log('Files:', files)}
      />
    </div>
  ),
};

