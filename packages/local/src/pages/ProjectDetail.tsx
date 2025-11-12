import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, Tabs, TabsContent, TabsList, TabsTrigger, Badge, Progress, Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot } from "@ctesibius/meccs-ui";
import { ArrowLeft, GanttChart, List, Table2, LayoutGrid } from "lucide-react";
import { getProjectById, getTasksByProjectId } from "../data/mockData";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = getProjectById(id || "");
  const tasks = getTasksByProjectId(id || "");

  if (!project) {
    return (
      <div className="p-6">
        <p>Project not found</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "in-review":
        return "outline";
      case "completed":
        return "secondary";
      case "on-hold":
        return "outline";
      default:
        return "secondary";
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "success";
      case "in-progress":
        return "default";
      case "pending":
        return "secondary";
      case "blocked":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate("/portfolio")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          {project.sourceId && (
            <p className="text-muted-foreground">Source: {project.sourceId}</p>
          )}
        </div>
        <Badge variant={getStatusColor(project.status)} className="ml-auto">
          {project.status}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-effect lg:col-span-2">
          <CardHeader>
            <CardTitle>Project Views</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="gantt" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="gantt">
                  <GanttChart className="h-4 w-4 mr-2" />
                  Gantt
                </TabsTrigger>
                <TabsTrigger value="list">
                  <List className="h-4 w-4 mr-2" />
                  List
                </TabsTrigger>
                <TabsTrigger value="table">
                  <Table2 className="h-4 w-4 mr-2" />
                  Table
                </TabsTrigger>
                <TabsTrigger value="kanban">
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Kanban
                </TabsTrigger>
              </TabsList>

              <TabsContent value="gantt" className="mt-4">
                <div className="h-96 flex items-center justify-center border border-border rounded-lg bg-muted/50">
                  <p className="text-muted-foreground">Gantt chart view - {tasks.length} tasks</p>
                </div>
              </TabsContent>

              <TabsContent value="list" className="mt-4">
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 border border-border rounded-lg flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{task.title}</span>
                          <Badge variant={getTaskStatusColor(task.status)}>
                            {task.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {task.assignee} • Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {task.estimatedHours}h
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="table" className="mt-4">
                <TableRoot>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Task</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Assignee</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Hours</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tasks.map((task) => (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">{task.title}</TableCell>
                          <TableCell>
                            <Badge variant={getTaskStatusColor(task.status)}>
                              {task.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{task.assignee}</TableCell>
                          <TableCell>
                            {new Date(task.dueDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>{task.estimatedHours}h</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableRoot>
              </TabsContent>

              <TabsContent value="kanban" className="mt-4">
                <div className="h-96 flex items-center justify-center border border-border rounded-lg bg-muted/50">
                  <p className="text-muted-foreground">Kanban board view - {tasks.length} tasks</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Project Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Progress</div>
              <Progress value={project.progress} />
              <div className="text-sm font-medium mt-1">{project.progress}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Start Date</div>
              <div className="text-sm font-medium">
                {new Date(project.startDate).toLocaleDateString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Due Date</div>
              <div className="text-sm font-medium">
                {new Date(project.dueDate).toLocaleDateString()}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-2">Team Members</div>
              <div className="flex -space-x-2">
                {project.teamMembers.map((member, idx) => (
                  <div key={idx} className="h-8 w-8 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs">
                    {member}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-2">Stakeholders</div>
              <div className="space-y-1">
                {project.stakeholders.map((stakeholder, idx) => (
                  <div key={idx} className="text-sm">{stakeholder}</div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

