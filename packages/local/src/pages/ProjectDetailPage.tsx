import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  TabsBlock,
  KanbanBlock,
  Badge,
  Avatar,
  AvatarFallback,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ctesibius/meccs-ui";
import {
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  GanttChart,
  LayoutGrid,
  List,
  Table2,
} from "lucide-react";
import {
  mockProject,
  mockTeamMembers,
  mockStatusConfigs,
  mockPriorityConfigs,
  type Task,
  type TeamMember
} from "../data/mockData";
import { KanbanConfig, type KanbanConfigState } from "../components/KanbanConfig";

// Get status color from user-defined configuration
// In a real app, this would come from database/user preferences
const getStatusColor = (task: Task) => {
  // If task has custom color, use it (allows per-task customization)
  if (task.statusColor) {
    return task.statusColor as any;
  }
  // Otherwise use the status configuration (user-defined in mockStatusConfigs)
  const config = mockStatusConfigs[task.status];
  return config?.variant || config?.color || "neutral";
};

// Get priority color from user-defined configuration
const getPriorityColor = (task: Task) => {
  // If task has custom color, use it (allows per-task customization)
  if (task.priorityColor) {
    return task.priorityColor as any;
  }
  // Otherwise use the priority configuration (user-defined in mockPriorityConfigs)
  const config = mockPriorityConfigs[task.priority];
  return config?.variant || config?.color || "neutral";
};

// Helper to get custom style if using hex colors (for future enhancement)
const getBadgeStyle = (task: Task, type: "status" | "priority") => {
  const color = type === "status" ? task.statusColor : task.priorityColor;
  // If color is a hex code (starts with #), return inline style
  if (color && color.startsWith("#")) {
    return { backgroundColor: color, color: "#fff" };
  }
  return undefined;
};

const getStatusLabel = (status: Task["status"]) => {
  switch (status) {
    case "done":
      return "Done";
    case "in-progress":
      return "In Progress";
    case "review":
      return "Review";
    case "todo":
      return "To Do";
    default:
      return status;
  }
};

const getTeamMember = (id: string): TeamMember | undefined => {
  return mockTeamMembers.find((member) => member.id === id);
};

export const ProjectDetailPage = () => {
  const project = mockProject;
  const teamMembers = project.teamMemberIds.map((id) => getTeamMember(id)).filter(Boolean) as TeamMember[];
  const [activeTab, setActiveTab] = React.useState("list");

  // Kanban config state (lifted to parent for access in tab row)
  const [kanbanConfig, setKanbanConfig] = React.useState<KanbanConfigState>({
    grouping: "status",
    visibleColumns: ["todo", "in-progress", "review", "done"],
    columnColors: {
      todo: "bg-muted",
      "in-progress": "bg-primary/10",
      review: "bg-warning/10",
      done: "bg-success/10",
    },
    sorting: "order",
    filters: {
      assignees: [],
      priorities: [],
      tags: [],
    },
  });

  // Available options for Kanban config (computed from project tasks)
  const availableAssignees = React.useMemo(() => {
    return mockTeamMembers.map((member) => ({ id: member.id, name: member.name }));
  }, []);

  const availablePriorities = React.useMemo(() => {
    return Array.from(new Set(project.tasks.map((t) => t.priority)));
  }, [project.tasks]);

  const availableTags = React.useMemo(() => {
    return Array.from(new Set(project.tasks.flatMap((t) => t.tags)));
  }, [project.tasks]);

  const allColumns = [
    { id: "column-todo", value: "todo", title: "To Do" },
    { id: "column-in-progress", value: "in-progress", title: "In Progress" },
    { id: "column-review", value: "review", title: "Review" },
    { id: "column-done", value: "done", title: "Done" },
  ];

  // List View Component
  const ListView = () => (
    <div className="space-y-4">
      {project.tasks.map((task) => {
        const assignee = getTeamMember(task.assigneeId);
        return (
          <Card key={task.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-lg">{task.title}</h3>
                    <Badge variant={getStatusColor(task)}>{getStatusLabel(task.status)}</Badge>
                    <Badge variant={getPriorityColor(task)}>{task.priority}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{task.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    {assignee && (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">{assignee.avatarFallback}</AvatarFallback>
                        </Avatar>
                        <span>{assignee.name}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                    {task.progress > 0 && (
                      <div className="flex items-center gap-2">
                        <Progress value={task.progress} className="w-24" />
                        <span className="text-xs">{task.progress}%</span>
                      </div>
                    )}
                  </div>
                  {task.tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {task.tags.map((tag) => (
                        <Badge key={tag} variant="neutral" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  // Table View Component
  const TableView = () => (
    <Card>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Assignee</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Progress</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {project.tasks.map((task) => {
              const assignee = getTeamMember(task.assigneeId);
              return (
                <TableRow key={task.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-muted-foreground">{task.description}</div>
                    </div>
                  </TableCell>
                  <TableCell className="h-16">
                    <div className="h-full flex items-center justify-center">
                      <Badge
                        variant={getStatusColor(task)}
                        className="w-[80%] min-h-[80%] flex items-center justify-center"
                      >
                        {getStatusLabel(task.status)}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="h-16">
                    <div className="h-full flex items-center justify-center">
                      <Badge
                        variant={getPriorityColor(task)}
                        className="w-[80%] min-h-[80%] flex items-center justify-center"
                      >
                        {task.priority}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    {assignee ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">{assignee.avatarFallback}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{assignee.name}</span>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 w-32">
                      <Progress value={task.progress} className="flex-1" />
                      <span className="text-xs text-muted-foreground">{task.progress}%</span>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  // Kanban View Component using KanbanBlock
  const KanbanView = () => {
    const [tasks, setTasks] = React.useState(project.tasks);
    const config = kanbanConfig; // Use config from parent

    // Apply filters
    const filteredTasks = React.useMemo(() => {
      let filtered = [...tasks];

      // Filter by assignees
      if (config.filters.assignees.length > 0) {
        filtered = filtered.filter((t) => config.filters.assignees.includes(t.assigneeId));
      }

      // Filter by priorities
      if (config.filters.priorities.length > 0) {
        filtered = filtered.filter((t) => config.filters.priorities.includes(t.priority));
      }

      // Filter by tags
      if (config.filters.tags.length > 0) {
        filtered = filtered.filter((t) => t.tags.some((tag) => config.filters.tags.includes(tag)));
      }

      return filtered;
    }, [tasks, config.filters]);

    // Apply sorting - sort after grouping for per-column sorting
    // First group by status, then sort within each group
    const sortedTasks = React.useMemo(() => {
      if (config.sorting === "none") {
        return filteredTasks;
      }

      // Group by status first
      const grouped: Record<string, typeof filteredTasks> = {};
      filteredTasks.forEach((task) => {
        if (!grouped[task.status]) {
          grouped[task.status] = [];
        }
        grouped[task.status].push(task);
      });

      // Sort within each group
      Object.keys(grouped).forEach((status) => {
        grouped[status].sort((a, b) => {
          switch (config.sorting) {
            case "order":
              // Sort by order field (lower number = higher position)
              const aOrder = a.order ?? 999;
              const bOrder = b.order ?? 999;
              return aOrder - bOrder;
            case "date":
              const aDate = a.dueDate ? new Date(a.dueDate).getTime() : 0;
              const bDate = b.dueDate ? new Date(b.dueDate).getTime() : 0;
              return aDate - bDate;
            case "priority":
              const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
              const aPriority = priorityOrder[a.priority] || 0;
              const bPriority = priorityOrder[b.priority] || 0;
              return bPriority - aPriority; // Higher priority first
            case "title":
              return a.title.localeCompare(b.title);
            default:
              return 0;
          }
        });
      });

      // Flatten back to array (order doesn't matter since KanbanBlock will regroup)
      return Object.values(grouped).flat();
    }, [filteredTasks, config.sorting]);

    // Determine grouping option
    const groupingOption = React.useMemo(() => {
      switch (config.grouping) {
        case "status":
          return { type: "status" as const, field: "status" };
        case "assignee":
          return { type: "field" as const, field: "assigneeId" };
        case "priority":
          return { type: "field" as const, field: "priority" };
        case "custom":
          return config.customGroupingField
            ? { type: "field" as const, field: config.customGroupingField }
            : { type: "status" as const, field: "status" };
        default:
          return { type: "status" as const, field: "status" };
      }
    }, [config.grouping, config.customGroupingField]);

    // Filter and apply colors to visible columns
    const visibleColumns = React.useMemo(() => {
      return allColumns
        .filter((col) => config.visibleColumns.includes(col.value))
        .map((col) => ({
          ...col,
          color: {
            header: config.columnColors[col.value] || "bg-muted",
          },
        }));
    }, [config.visibleColumns, config.columnColors]);

    return (
      <div className="space-y-4">
        <KanbanBlock
          items={sortedTasks}
        renderCard={(task) => {
                        const assignee = getTeamMember(task.assigneeId);
                        return (
            <Card className="border-2 border-border cursor-pointer kanban-card-lift">
                            <CardContent className="pt-4">
                              <div className="space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-medium text-sm">{task.title}</h4>
                                  <Badge variant={getPriorityColor(task)} className="text-xs">
                                    {task.priority}
                                  </Badge>
                                </div>
                  {task.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {task.description}
                    </p>
                  )}
                                {assignee && (
                                  <div className="flex items-center gap-2">
                                    <Avatar className="h-5 w-5">
                                      <AvatarFallback className="text-xs">{assignee.avatarFallback}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs text-muted-foreground">{assignee.name}</span>
                                  </div>
                                )}
                                {task.progress > 0 && (
                                  <Progress value={task.progress} className="h-1" />
                                )}
                  {task.dueDate && (
                    <div className="text-xs text-muted-foreground">
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                  )}
                              </div>
                            </CardContent>
                          </Card>
                        );
        }}
        columns={visibleColumns}
        grouping={groupingOption}
        onItemMove={(task, fromColumn, toColumn) => {
          // toColumn is the column value (e.g., "todo", "in-progress")
          const newStatus = toColumn as Task["status"];
          setTasks((prev) => {
            // Get tasks in the target column to determine new order
            const targetColumnTasks = prev.filter((t) => t.status === newStatus && t.id !== task.id);
            const newOrder = targetColumnTasks.length > 0
              ? Math.max(...targetColumnTasks.map((t) => t.order ?? 0)) + 1
              : 1;

            return prev.map((t) =>
              t.id === task.id
                ? { ...t, status: newStatus, order: newOrder }
                : t
            );
          });
        }}
        onItemReorder={(task, newIndex, columnId, newOrder) => {
          // Update order for all tasks in the column based on newOrder array
          setTasks((prev) => {
            // Find the column value from columnId
            const column = [
              { id: "column-todo", value: "todo" },
              { id: "column-in-progress", value: "in-progress" },
              { id: "column-review", value: "review" },
              { id: "column-done", value: "done" },
            ].find((col) => col.id === columnId);

            if (!column) return prev;

            const status = column.value as Task["status"];

            // Update order for all tasks in this column based on newOrder array
            return prev.map((t) => {
              if (t.status === status) {
                const orderIndex = newOrder.findIndex((id) => String(id) === String(t.id));
                if (orderIndex !== -1) {
                  return { ...t, order: orderIndex + 1 };
                }
              }
              return t;
            });
          });
        }}
        enableDragDrop={true}
        enableReorderWithinColumn={config.sorting === "order" || config.sorting === "none"}
        maxHeight="600px"
        autoGenerateColumns={config.grouping === "custom" || (config.grouping !== "status" && visibleColumns.length === 0)}
      />
      </div>
    );
  };

  // Gantt View Component (Placeholder)
  const GanttView = () => (
    <Card>
      <CardHeader>
        <CardTitle>Gantt Chart</CardTitle>
        <CardDescription>
          Gantt chart visualization will be implemented here. This is a placeholder view.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {project.tasks.map((task) => {
            const assignee = getTeamMember(task.assigneeId);
            const startDate = task.startDate ? new Date(task.startDate) : new Date(task.dueDate);
            const endDate = new Date(task.dueDate);
            const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

            return (
              <div key={task.id} className="space-y-2">
                <div className="flex items-center gap-4">
                  <div className="w-48">
                    <div className="font-medium">{task.title}</div>
                    <div className="text-sm text-muted-foreground">
                      {assignee?.name} • {daysDiff} days
                    </div>
                  </div>
                  <div className="flex-1 relative h-8 bg-muted rounded">
                    <div
                      className="absolute h-full bg-primary rounded flex items-center justify-center text-xs text-primary-foreground"
                      style={{
                        width: `${Math.min((task.progress / 100) * 100, 100)}%`,
                      }}
                    >
                      {task.progress > 10 && `${task.progress}%`}
                    </div>
                  </div>
                  <div className="w-32 text-sm text-muted-foreground">
                    {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Project Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">{project.name}</h1>
            <p className="text-muted-foreground text-lg">{project.description}</p>
          </div>
          <Badge
            variant={project.status === "active" ? "info" : project.status === "completed" ? "success" : "neutral"}
          >
            {project.status}
          </Badge>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Timeline</div>
                  <div className="font-semibold">
                    {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-info/10 rounded-lg">
                  <Users className="h-5 w-5 text-info" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Team Members</div>
                  <div className="font-semibold">{teamMembers.length} members</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-success/10 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Tasks</div>
                  <div className="font-semibold">
                    {project.tasks.filter((t) => t.status === "done").length} / {project.tasks.length} completed
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-warning/10 rounded-lg">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Progress</div>
                  <div className="font-semibold">{project.progress}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Overall Progress</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <Progress value={project.progress} />
            </div>
          </CardContent>
        </Card>

        {/* Team Members */}
        <Card>
          <CardHeader>
            <CardTitle>Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{member.avatarFallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Different Views - Using TabsBlock with 3 Layer Card Design */}
      <div>
        <div className="mb-4">
          <h2 className="text-2xl font-bold mb-1">Tasks</h2>
          <p className="text-muted-foreground">View tasks in different formats: Gantt chart, Kanban board, List, or Table</p>
        </div>
        {/* Layer 1: Main outer card (card color) */}
        <div className="bg-card rounded-lg p-4 shadow-lg">
          {/* Layer 2: Middle tab area (background color) */}
          <div className="bg-background rounded-lg p-4">
            {/* Tab buttons layer */}
            <div className="mb-2 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <TabsBlock
                  variant="solid"
                  className="w-auto"
                  tabs={[
                    {
                      label: (
                        <span className="flex items-center gap-1.5">
                  <GanttChart className="h-3.5 w-3.5" />
                  Gantt
                        </span>
                      ),
                      value: "gantt",
                      content: null,
                    },
                    {
                      label: (
                        <span className="flex items-center gap-1.5">
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Kanban
                        </span>
                      ),
                      value: "kanban",
                      content: null,
                    },
                    {
                      label: (
                        <span className="flex items-center gap-1.5">
                  <List className="h-3.5 w-3.5" />
                  List
                        </span>
                      ),
                      value: "list",
                      content: null,
                    },
                    {
                      label: (
                        <span className="flex items-center gap-1.5">
                  <Table2 className="h-3.5 w-3.5" />
                  Table
                        </span>
                      ),
                      value: "table",
                      content: null,
                    },
                  ]}
                  defaultValue="list"
                  onValueChange={setActiveTab}
                />
              </div>
              {activeTab === "kanban" && (
                <div className="shrink-0">
                  <KanbanConfig
                    config={kanbanConfig}
                    onConfigChange={setKanbanConfig}
                    availableAssignees={availableAssignees}
                    availablePriorities={availablePriorities}
                    availableTags={availableTags}
                    availableColumns={allColumns}
                  />
                </div>
              )}
            </div>
            {/* Layer 3: Content card (card color again) - offset and smaller */}
            <div className="mt-4 -mx-2">
              {activeTab === "gantt" && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
              <GanttView />
                </div>
              )}
              {activeTab === "kanban" && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
              <KanbanView />
                </div>
              )}
              {activeTab === "list" && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
              <ListView />
                </div>
              )}
              {activeTab === "table" && (
                <div className="p-6 bg-card rounded-lg shadow-md border border-border">
              <TableView />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

