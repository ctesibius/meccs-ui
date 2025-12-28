# FileUpload

## Description

A drag-and-drop file upload component with file type validation, size limits, and preview thumbnails for images. Supports multiple file uploads.

## Visual Design

- Drag-and-drop zone with dashed border
- Hover and active states
- File preview thumbnails for images
- File list with remove buttons
- Error messages
- Upload icon indicator

## Use Cases

- File upload forms
- Image galleries
- Document uploads
- Avatar uploads
- Bulk file uploads
- Media management

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| onFilesChange | `(files: File[]) => void` | - | Callback when files change |
| accept | `string` | - | Accepted file types (e.g., "image/*", ".pdf") |
| maxSize | `number` | `10485760` (10MB) | Maximum file size in bytes |
| maxFiles | `number` | `10` | Maximum number of files |
| disabled | `boolean` | `false` | Disable the file upload |
| showPreview | `boolean` | `true` | Show file previews for images |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `FileUpload` - Main file upload component

## Examples

### Basic File Upload

```typescript
import { FileUpload } from '@ctesibius/meccs-ui';

<FileUpload onFilesChange={(files) => console.log(files)} />
```

### Image Only

```typescript
<FileUpload 
  accept="image/*"
  onFilesChange={setFiles}
  maxSize={5 * 1024 * 1024} // 5MB
/>
```

### Single File

```typescript
<FileUpload 
  maxFiles={1}
  onFilesChange={handleFileChange}
/>
```

### With Limits

```typescript
<FileUpload 
  accept=".pdf,.doc,.docx"
  maxSize={2 * 1024 * 1024} // 2MB
  maxFiles={5}
  onFilesChange={setFiles}
/>
```

### Without Previews

```typescript
<FileUpload 
  showPreview={false}
  onFilesChange={setFiles}
/>
```

### Disabled

```typescript
<FileUpload 
  disabled
  onFilesChange={setFiles}
/>
```

## Accessibility

- Uses semantic HTML elements
- Keyboard accessible file input
- Error messages for validation
- File information clearly displayed
- Remove buttons have aria-labels

## Related Components

- **Input** - For text input
- **Button** - Used for remove actions
- **Badge** - Could be used for file tags

## Implementation Details

- **File Validation**: Validates file count and size
- **Preview Generation**: Uses URL.createObjectURL for image previews
- **Drag and Drop**: Full drag-and-drop support
- **Error Handling**: Displays error messages for validation failures
- **File Formatting**: Helper function for file size display

