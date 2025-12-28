# Group

## Description

A group component for visually connecting related elements. Uses clip-path for seamless connections between items.

## Visual Design

- Seamless item connections
- Clip-path based styling
- Flexible layout

## Use Cases

- Button groups
- Input groups
- Connected elements
- Toolbar groups

## API

### Props

#### Group

Container for grouped items.

#### GroupItem

Individual item in the group.

#### GroupSeparator

Visual separator between items.

### Exported Components

- `Group` - Root container
- `GroupItem` - Group item
- `GroupSeparator` - Separator

## Examples

### Basic Group

```typescript
import { Group, GroupItem, GroupSeparator } from '@ctesibius/meccs-ui';

<Group>
  <GroupItem>Item 1</GroupItem>
  <GroupSeparator />
  <GroupItem>Item 2</GroupItem>
</Group>
```

### With Buttons

```typescript
<Group>
  <GroupItem>
    <Button>Left</Button>
  </GroupItem>
  <GroupItem>
    <Button>Right</Button>
  </GroupItem>
</Group>
```

## Accessibility

- `role="group"` for semantics
- Maintains individual element accessibility

## Related Components

- **Button** - Often grouped
- **Input** - For input groups

## Implementation Details

- Clip-path for seamless connections
- CSS custom properties for positioning
- Flexible item support

