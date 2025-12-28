# Timeline

## Description

A vertical timeline component for displaying events and activities in chronological order.

## Visual Design

- Vertical timeline with line
- Icons for events
- Variant colors
- Timestamps
- Descriptions

## Use Cases

- Activity feeds
- Event history
- Progress tracking
- Audit logs
- Status updates

## API

### Props

#### TimelineItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| title | `string` | - | **Required** - Event title |
| description | `React.ReactNode` | - | Event description |
| timestamp | `string` | - | Timestamp text |
| icon | `React.ReactNode` | - | Icon component |
| variant | `"default" \| "primary" \| "success" \| "warning" \| "destructive"` | `"default"` | Color variant |
| isLast | `boolean` | `false` | Last item indicator |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `Timeline` - Container component
- `TimelineItem` - Individual timeline item

## Examples

### Basic Timeline

```typescript
import { Timeline, TimelineItem } from '@ctesibius/meccs-ui';
import { Check } from 'lucide-react';

<Timeline>
  <TimelineItem
    title="Event 1"
    description="Description"
    timestamp="2 hours ago"
    icon={<Check />}
  />
  <TimelineItem
    title="Event 2"
    timestamp="1 hour ago"
    variant="success"
  />
</Timeline>
```

## Accessibility

- Semantic structure
- Icon alt text
- Screen reader support

## Related Components

- **Accordion** - For collapsible content
- **Card** - For timeline item content

## Implementation Details

- Vertical line rendering
- Variant color system
- Icon support

