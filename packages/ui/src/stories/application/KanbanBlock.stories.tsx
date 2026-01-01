import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { KanbanBlock } from "@/blocks/content/kanban/KanbanBlock";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Link2, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockTasks, type Task } from "@/stories/mockdata";

const meta = {
  title: "Application/KanbanBlock",
  component: KanbanBlock,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A scalable Kanban board component that provides structure and drag-and-drop functionality. Users provide their own card components via the renderCard prop.",
      },
    },
    designTokens: {
      colors: ['--background', '--card', '--border', '--muted', '--muted-foreground', '--foreground'],
      spacing: ['--spacing-2', '--spacing-3', '--spacing-4'],
    },
    sourceCode: {
      component: 'packages/ui/src/blocks/content/kanban/KanbanBlock.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ["autodocs"],
  argTypes: {
    enableDragDrop: {
      control: "boolean",
      description: "Enable drag and drop functionality",
    },
    enableColumnReorder: {
      control: "boolean",
      description: "Enable column reordering",
    },
    autoGenerateColumns: {
      control: "boolean",
      description: "Automatically generate columns from data",
    },
    columnWidth: {
      control: "text",
      description: "Width of each column",
    },
  },
} satisfies Meta<typeof KanbanBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

// Example card component for stories
const ExampleTaskCard = ({ item }: { item: Task }) => {
  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "urgent":
        return "text-pink-500";
      case "high":
        return "text-yellow-500";
      case "normal":
        return "text-blue-500";
      case "low":
        return "text-gray-500";
      default:
        return "text-muted-foreground";
    }
  };

  const formatDueDate = (dueDate?: string) => {
    if (!dueDate) return "";
    const date = new Date(dueDate);
    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays < 7) return `In ${diffDays} days`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <Card className="border-2 border-border cursor-pointer kanban-card-lift">
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="font-semibold text-sm">{item.title}</h3>
          {item.description && (
            <p className="text-xs text-muted-foreground">{item.description}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          {item.assignee && (
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src={item.assignee.avatar} />
                <AvatarFallback className="text-xs">
                  {item.assignee.initials || item.assignee.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">
                {item.assignee.name}
              </span>
            </div>
          )}
          {item.dueDate && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{formatDueDate(item.dueDate)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          {item.priority && (
            <div className="flex items-center gap-1">
              <Flag className={cn("h-3 w-3", getPriorityColor(item.priority))} />
              <span className={cn("text-xs capitalize", getPriorityColor(item.priority))}>
                {item.priority}
              </span>
            </div>
          )}
          {item.links !== undefined && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Link2 className="h-3 w-3" />
              <span>{item.links === 0 ? "Add link" : `${item.links} link${item.links !== 1 ? "s" : ""}`}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const Default: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);

    return (
      <KanbanBlock
        items={tasks}
        renderCard={(item) => <ExampleTaskCard item={item} />}
        grouping={{ type: "status", field: "status" }}
        autoGenerateColumns={true}
        columnColors={{
          "in-research": "bg-yellow-500/10",
          "in-design": "bg-green-500/10",
          "in-development": "bg-blue-500/10",
        }}
        onItemMove={(item, fromColumn, toColumn) => {
          // toColumn is the column value (status)
          setTasks((prev) =>
            prev.map((task) =>
              task.id === item.id ? { ...task, status: toColumn } : task
            )
          );
        }}
        enableDragDrop={true}
      />
    );
  },
};

export const WithCustomColumns: Story = {
  args: {
    enableDragDrop: true,
    enableColumnReorder: true,
    autoGenerateColumns: true,
    columnWidth: ""
  },

  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);

    return (
      <KanbanBlock
        items={tasks}
        renderCard={(item) => <ExampleTaskCard item={item} />}
        columns={[
          {
            id: "todo",
            title: "To Do",
            value: "todo",
            color: { header: "bg-muted" },
          },
          {
            id: "in-progress",
            title: "In Progress",
            value: "in-progress",
            color: { header: "bg-primary/10" },
          },
          {
            id: "done",
            title: "Done",
            value: "done",
            color: { header: "bg-success/10" },
          },
        ]}
        grouping={{ type: "status", field: "status" }}
        onItemMove={(item, fromColumn, toColumn) => {
          // toColumn is the column value (status)
          setTasks((prev) =>
            prev.map((task) =>
              task.id === item.id ? { ...task, status: toColumn } : task
            )
          );
        }}
        enableDragDrop={true}
      />
    );
  }
};

export const GroupedByUser: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);

    return (
      <KanbanBlock
        items={tasks}
        renderCard={(item) => <ExampleTaskCard item={item} />}
        grouping={{ type: "user", field: "assignee.name" }}
        autoGenerateColumns={true}
        onItemMove={(item, fromColumn, toColumn) => {
          // toColumn is the column value (user name)
          setTasks((prev) =>
            prev.map((task) =>
              task.id === item.id
                ? { ...task, assignee: { ...task.assignee, name: toColumn } }
                : task
            )
          );
        }}
        enableDragDrop={true}
      />
    );
  },
};

export const GroupedByPriority: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);

    return (
      <KanbanBlock
        items={tasks}
        renderCard={(item) => <ExampleTaskCard item={item} />}
        grouping={{ type: "field", field: "priority" }}
        autoGenerateColumns={true}
        columnColors={{
          urgent: "bg-pink-500/10",
          high: "bg-yellow-500/10",
          normal: "bg-blue-500/10",
          low: "bg-gray-500/10",
        }}
        onItemMove={(item, fromColumn, toColumn) => {
          // toColumn is the column value (priority)
          setTasks((prev) =>
            prev.map((task) =>
              task.id === item.id ? { ...task, priority: toColumn as any } : task
            )
          );
        }}
        enableDragDrop={true}
      />
    );
  },
};

export const WithoutDragDrop: Story = {
  render: () => (
    <KanbanBlock
      items={mockTasks}
      renderCard={(item) => <ExampleTaskCard item={item} />}
      grouping={{ type: "status", field: "status" }}
      autoGenerateColumns={true}
      enableDragDrop={false}
    />
  ),
};

export const WithConditionalReordering: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);
    const [sorting, setSorting] = React.useState<"order" | "date" | "priority" | "title">("order");

    // Sort tasks based on selected method
    const sortedTasks = React.useMemo(() => {
      const sorted = [...tasks];
      if (sorting === "order") {
        // Assume order field exists (would need to be added to mock data)
        return sorted;
      }
      return sorted.sort((a, b) => {
        switch (sorting) {
          case "date":
            const aDate = a.dueDate ? new Date(a.dueDate).getTime() : 0;
            const bDate = b.dueDate ? new Date(b.dueDate).getTime() : 0;
            return aDate - bDate;
          case "priority":
            const priorityOrder = { urgent: 4, high: 3, normal: 2, low: 1 };
            const aPriority = priorityOrder[a.priority as keyof typeof priorityOrder] || 0;
            const bPriority = priorityOrder[b.priority as keyof typeof priorityOrder] || 0;
            return bPriority - aPriority;
          case "title":
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
    }, [tasks, sorting]);

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
          <label className="text-sm font-medium">Sort Method:</label>
          <select
            value={sorting}
            onChange={(e) => setSorting(e.target.value as any)}
            className="px-3 py-1.5 rounded-md border border-input bg-background"
          >
            <option value="order">Custom Order (reordering enabled)</option>
            <option value="date">Due Date (reordering disabled)</option>
            <option value="priority">Priority (reordering disabled)</option>
            <option value="title">Title (reordering disabled)</option>
          </select>
          <span className="text-xs text-muted-foreground">
            {sorting === "order"
              ? "✓ You can reorder items within columns"
              : "⚠ Reordering within columns is disabled (automatic sort active)"}
          </span>
        </div>
        <KanbanBlock
          items={sortedTasks}
          renderCard={(item) => <ExampleTaskCard item={item} />}
          grouping={{ type: "status", field: "status" }}
          autoGenerateColumns={true}
          enableReorderWithinColumn={sorting === "order"}
          onItemMove={(item, fromColumn, toColumn) => {
            setTasks((prev) =>
              prev.map((task) =>
                task.id === item.id ? { ...task, status: toColumn } : task
              )
            );
          }}
          enableDragDrop={true}
        />
      </div>
    );
  },
};

export const CustomColumnWidth: Story = {
  render: () => {
    const [tasks, setTasks] = React.useState(mockTasks);

    return (
      <KanbanBlock
        items={tasks}
        renderCard={(item) => <ExampleTaskCard item={item} />}
        grouping={{ type: "status", field: "status" }}
        autoGenerateColumns={true}
        columnWidth={400}
        onItemMove={(item, fromColumn, toColumn) => {
          // toColumn is the column value (status)
          setTasks((prev) =>
            prev.map((task) =>
              task.id === item.id ? { ...task, status: toColumn } : task
            )
          );
        }}
        enableDragDrop={true}
      />
    );
  },
};

