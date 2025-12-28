# Command

## Description

A command palette component built on cmdk. Provides a searchable command interface with keyboard navigation.

## Visual Design

- Search input
- Command list
- Keyboard navigation
- Grouped commands
- Dialog integration

## Use Cases

- Command palette
- Search interface
- Keyboard shortcuts
- Command menus
- Quick actions

## API

### Props

#### Command

Root command container.

#### CommandDialog

Command in a dialog modal.

#### CommandInput

Search input component.

#### CommandList

Scrollable command list.

#### CommandEmpty

Empty state component.

#### CommandGroup

Group of related commands.

#### CommandItem

Individual command item.

#### CommandSeparator

Visual separator.

### Exported Components

- `Command` - Root container
- `CommandDialog` - Dialog wrapper
- `CommandInput` - Search input
- `CommandList` - Command list
- `CommandEmpty` - Empty state
- `CommandGroup` - Command group
- `CommandItem` - Command item
- `CommandSeparator` - Separator

## Examples

### Basic Command

```typescript
import { Command, CommandInput, CommandList, CommandItem } from '@ctesibius/meccs-ui';

<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandItem>Item 1</CommandItem>
    <CommandItem>Item 2</CommandItem>
  </CommandList>
</Command>
```

### Command Dialog

```typescript
import { CommandDialog, CommandInput, CommandList, CommandItem } from '@ctesibius/meccs-ui';

<CommandDialog open={open} onOpenChange={setOpen}>
  <CommandInput />
  <CommandList>
    <CommandItem>Action 1</CommandItem>
  </CommandList>
</CommandDialog>
```

## Accessibility

- Keyboard navigation (Arrow keys, Enter)
- Search functionality
- Screen reader support

## Related Components

- **Select** - For selection dropdowns
- **Search** - For search inputs

## Implementation Details

- Built on cmdk library
- Fuzzy search
- Keyboard shortcuts

