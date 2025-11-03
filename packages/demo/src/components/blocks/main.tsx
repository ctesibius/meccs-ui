import { useState, useEffect, useMemo, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableRoot,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
  Progress,
  Button,
  Checkbox,
  Separator,
  Input,
  LineChart,
  BarChart,
  AreaChart,
  DonutChart,
  BarList,
} from "@ctesibius/meccs-ui";
import {
  TrendingUp,
  Users,
  CheckCircle2,
  FolderKanban,
  MoreHorizontal,
  Clock,
  AlertCircle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  Download,
  Trash2,
  Archive,
  RotateCcw,
} from "lucide-react";
import {
  allProjects,
  allTasks,
  allActivities,
  allTeamMembers,
  getActiveProjects,
  getArchivedProjects,
  projectProgressOverTime,
  taskCompletionData,
  teamWorkloadData,
  projectStatusDistribution,
  topProjectsByProgress,
  type Project,
} from "../../data/mockData";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

// IndeterminateCheckbox component for row selection
const IndeterminateCheckbox = ({
  indeterminate,
  className,
  checked,
  onChange,
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  indeterminate?: boolean;
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof indeterminate === "boolean" && ref.current) {
      ref.current.indeterminate = !checked && indeterminate;
    }
  }, [indeterminate, checked]);

  return (
    <div className="relative">
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
        {...rest}
      />
      <div
        className={`peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
          checked || indeterminate
            ? "bg-primary text-primary-foreground"
            : "bg-background"
        } ${className || ""}`}
        data-state={checked ? "checked" : indeterminate ? "indeterminate" : "unchecked"}
      >
        {(checked || indeterminate) && (
          <div className="flex items-center justify-center text-current">
            {indeterminate && !checked ? (
              <div className="h-0.5 w-2.5 bg-primary-foreground" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface MainContentProps {
  activeSection?: string;
  portfolioView?: "all" | "active" | "archived";
}

export function MainContent({ activeSection = "home", portfolioView = "all" }: MainContentProps) {
  const [tasks, setTasks] = useState(allTasks);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  // Portfolio table data based on view
  const portfolioData = useMemo(() => {
    let data: Project[] = [];
    if (activeSection === "portfolio") {
      switch (portfolioView) {
        case "active":
          data = getActiveProjects();
          break;
        case "archived":
          data = getArchivedProjects();
          break;
        default:
          data = allProjects;
      }
    }
    return data;
  }, [activeSection, portfolioView]);

  // Filter portfolio data by search
  const filteredPortfolioData = useMemo(() => {
    if (!searchQuery) return portfolioData;
    const query = searchQuery.toLowerCase();
    return portfolioData.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.owner?.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
    );
  }, [portfolioData, searchQuery]);

  // Portfolio table columns
  const portfolioColumns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }: { table: any }) => (
          <IndeterminateCheckbox
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }: { row: any }) => (
          <IndeterminateCheckbox
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            indeterminate={row.getIsSomeSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
        enableSorting: false,
      },
      {
        header: "Project",
        accessorKey: "name",
        enableSorting: true,
        cell: ({ row }: { row: any }) => (
          <div>
            <div className="font-medium">{row.original.name}</div>
            {row.original.description && (
              <div className="text-xs text-muted-foreground">{row.original.description}</div>
            )}
          </div>
        ),
      },
      {
        header: "Owner",
        accessorKey: "owner",
        enableSorting: true,
      },
      {
        header: "Status",
        accessorKey: "status",
        enableSorting: true,
        cell: ({ row }: { row: any }) => getStatusBadge(row.original.status),
      },
      {
        header: "Progress",
        accessorKey: "progress",
        enableSorting: true,
        cell: ({ row }: { row: any }) => (
          <div className="flex items-center gap-2">
            <Progress value={row.original.progress} className="w-16" />
            <span className="text-sm text-muted-foreground">{row.original.progress}%</span>
          </div>
        ),
      },
      {
        header: "Due Date",
        accessorKey: "dueDate",
        enableSorting: true,
      },
      {
        header: "Last Updated",
        accessorKey: "lastUpdated",
        enableSorting: true,
      },
    ],
    []
  );

  const portfolioTable = useReactTable({
    data: filteredPortfolioData,
    columns: portfolioColumns,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      rowSelection,
    },
  });

  const handleTaskToggle = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
      active: "default",
      "in-review": "secondary",
      completed: "outline",
      "on-hold": "outline",
      archived: "secondary",
    };
    const colors: Record<string, string> = {
      active: "text-green-600 border-green-600",
      "in-review": "text-blue-600 border-blue-600",
      completed: "text-gray-600 border-gray-600",
      "on-hold": "text-orange-600 border-orange-600",
      archived: "text-muted-foreground",
    };

    return (
      <Badge variant={variants[status] || "outline"} className={colors[status]}>
        {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
      </Badge>
    );
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: "text-destructive",
      medium: "text-warning",
      low: "text-muted-foreground",
    };
    return colors[priority] || "text-muted-foreground";
  };

  const stats = {
    totalProjects: allProjects.length,
    activeProjects: allProjects.filter((p) => p.status === "active").length,
    completedTasks: tasks.filter((t) => t.completed).length,
    teamMembers: allTeamMembers.length,
  };

  const selectedCount = Object.keys(rowSelection).length;

  // Render portfolio views
  if (activeSection === "portfolio") {
    return (
      <main className="flex-1 overflow-y-auto bg-background rounded-lg border border-border">
        <div className="p-4 space-y-4">

          {/* Portfolio Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {portfolioView === "all" && "All Projects"}
                {portfolioView === "active" && "Active Projects"}
                {portfolioView === "archived" && "Archived Projects"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {portfolioView === "all" && "Manage all your projects"}
                {portfolioView === "active" && "Projects currently in progress"}
                {portfolioView === "archived" && "Completed and archived projects"}
              </p>
            </div>
            {selectedCount > 0 && (
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Selected
                </Button>
                {portfolioView === "archived" ? (
                  <Button size="sm" variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Restore Selected
                  </Button>
                ) : (
                  <Button size="sm" variant="outline">
                    <Archive className="h-4 w-4 mr-2" />
                    Archive Selected
                  </Button>
                )}
                <Button size="sm" variant="destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Selected
                </Button>
              </div>
            )}
          </div>

          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {portfolioView === "all" && "All Projects"}
                    {portfolioView === "active" && "Active Projects"}
                    {portfolioView === "archived" && "Archived Projects"}
                  </CardTitle>
                  <CardDescription>
                    {selectedCount > 0
                      ? `${selectedCount} ${selectedCount === 1 ? "project" : "projects"} selected`
                      : `${filteredPortfolioData.length} ${filteredPortfolioData.length === 1 ? "project" : "projects"} total`}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <TableRoot>
                <Table>
                  <TableHeader>
                    {portfolioTable.getHeaderGroups().map((headerGroup) => (
                      <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <TableHead
                            key={header.id}
                            className={
                              header.id === "costs" || header.id === "lastEdited"
                                ? "text-right"
                                : ""
                            }
                          >
                            {header.column.getCanSort() && header.id !== "select" ? (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-auto p-0 font-semibold hover:bg-transparent"
                                onClick={header.column.getToggleSortingHandler()}
                              >
                                {flexRender(header.column.columnDef.header, header.getContext())}
                                {header.column.getIsSorted() === "asc" ? (
                                  <ArrowUp className="ml-1 h-4 w-4" />
                                ) : header.column.getIsSorted() === "desc" ? (
                                  <ArrowDown className="ml-1 h-4 w-4" />
                                ) : (
                                  <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                                )}
                              </Button>
                            ) : (
                              flexRender(header.column.columnDef.header, header.getContext())
                            )}
                          </TableHead>
                        ))}
                      </TableRow>
                    ))}
                  </TableHeader>
                  <TableBody>
                    {portfolioTable.getRowModel().rows.length > 0 ? (
                      portfolioTable.getRowModel().rows.map((row) => (
                        <TableRow
                          key={row.id}
                          onClick={() => row.toggleSelected(!row.getIsSelected())}
                          className={`cursor-pointer select-none ${
                            row.getIsSelected() ? "bg-muted/50" : ""
                          }`}
                        >
                          {row.getVisibleCells().map((cell, index) => (
                            <TableCell
                              key={cell.id}
                              className={`relative ${
                                cell.column.id === "costs" || cell.column.id === "lastEdited"
                                  ? "text-right"
                                  : ""
                              }`}
                            >
                              {index === 0 && row.getIsSelected() && (
                                <div className="absolute inset-y-0 left-0 w-0.5 bg-primary" />
                              )}
                              {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={portfolioColumns.length} className="text-center text-muted-foreground py-8">
                          {searchQuery ? "No projects found matching your search." : "No projects available."}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableRoot>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  // Render home dashboard
  return (
    <main className="flex-1 overflow-y-auto bg-background rounded-lg border border-border">
      <div className="p-4 space-y-4">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProjects}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeProjects} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.completedTasks}</div>
              <p className="text-xs text-muted-foreground">
                {tasks.length - stats.completedTasks} remaining
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Team Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.teamMembers}</div>
              <p className="text-xs text-muted-foreground">All active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeProjects}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.activeProjects - 1} from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Project Progress</CardTitle>
              <CardDescription>Projects by status over time</CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <BarChart
                data={projectProgressOverTime}
                index="month"
                categories={["completed", "inProgress", "pending"]}
                colors={["success", "cyan", "muted"]}
                valueFormatter={(value) => value.toString()}
                stack={true}
                showXAxis={true}
                showYAxis={true}
                showGridLines={true}
                showTooltip={true}
                showLegend={true}
                allowDecimals={false}
                layout="vertical"
              />
            </CardContent>
          </Card>

          {/* Task Completion Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Task Completion</CardTitle>
              <CardDescription>Tasks completed per week</CardDescription>
            </CardHeader>
            <CardContent>
              <LineChart
                data={taskCompletionData}
                index="week"
                categories={["tasks"]}
                valueFormatter={(value) => value.toString()}
              />
            </CardContent>
          </Card>
        </div>

        {/* Additional Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Project Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Project Status</CardTitle>
              <CardDescription>Distribution by status</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <DonutChart
                data={projectStatusDistribution}
                category="name"
                value="value"
                colors={["primary", "blue", "success", "warning", "muted"]}
                variant="donut"
                label={`${stats.totalProjects}`}
                showLabel={true}
              />
            </CardContent>
          </Card>

          {/* Team Workload */}
          <Card>
            <CardHeader>
              <CardTitle>Team Workload</CardTitle>
              <CardDescription>Current workload distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <AreaChart
                data={teamWorkloadData.map((m) => ({ name: m.name.split(" ")[0], workload: m.workload }))}
                index="name"
                categories={["workload"]}
                valueFormatter={(value) => `${value}%`}
                showXAxis={true}
                showYAxis={true}
              />
            </CardContent>
          </Card>

          {/* Top Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Top Projects</CardTitle>
              <CardDescription>By progress</CardDescription>
            </CardHeader>
            <CardContent>
              <BarList
                data={topProjectsByProgress}
                valueFormatter={(value) => `${value}%`}
                showPercentage={true}
                color="primary"
              />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Projects Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Projects</CardTitle>
              <CardDescription>
                Latest project updates and progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TableRoot>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allProjects.slice(0, 4).map((project) => (
                      <TableRow key={project.id}>
                        <TableCell className="font-medium">
                          {project.name}
                        </TableCell>
                        <TableCell>{getStatusBadge(project.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={project.progress} className="w-16" />
                            <span className="text-sm text-muted-foreground">
                              {project.progress}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableRoot>
            </CardContent>
          </Card>

          {/* Today's Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Tasks</CardTitle>
              <CardDescription>Your tasks for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-2 rounded-md hover:bg-accent transition-colors"
                  >
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleTaskToggle(task.id)}
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-medium ${
                          task.completed ? "line-through text-muted-foreground" : ""
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          {task.assignee}
                        </span>
                        <span className="text-xs">•</span>
                        <span
                          className={`text-xs ${getPriorityColor(task.priority)}`}
                        >
                          {task.priority}
                        </span>
                        <span className="text-xs">•</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {task.dueDate}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and changes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {allActivities.map((activity, index) => (
                <div key={activity.id}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {activity.type === "task" && (
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      )}
                      {activity.type === "project" && (
                        <FolderKanban className="h-4 w-4 text-blue-600" />
                      )}
                      {activity.type === "comment" && (
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                      )}
                      {activity.type === "update" && (
                        <Clock className="h-4 w-4 text-purple-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm">
                        <span className="font-medium">{activity.user}</span>{" "}
                        {activity.action}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {activity.timestamp}
                      </div>
                    </div>
                  </div>
                  {index < allActivities.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
