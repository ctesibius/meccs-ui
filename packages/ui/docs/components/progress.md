# Progress

## Description

A progress bar component for displaying task completion or loading states.

## Visual Design

- Horizontal progress bar
- Smooth animations
- Customizable height
- Percentage-based

## Use Cases

- File uploads
- Form completion
- Loading states
- Task progress

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `number` | `0` | Current progress value |
| max | `number` | `100` | Maximum value |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `Progress` - Progress bar component

## Examples

### Basic Progress

```typescript
import { Progress } from '@ctesibius/meccs-ui';

<Progress value={50} />
```

### With Custom Max

```typescript
<Progress value={75} max={100} />
```

### Animated

```typescript
const [progress, setProgress] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
  }, 500);
  return () => clearInterval(timer);
}, []);

<Progress value={progress} />
```

## Accessibility

- `role="progressbar"`
- `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- Screen reader support

## Related Components

- **Skeleton** - For loading placeholders
- **Spinner** - For indeterminate loading

## Implementation Details

- Percentage calculation
- Smooth transitions
- Design system colors

