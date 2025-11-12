import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot } from "@ctesibius/meccs-ui";
import { Plus, ArrowRight, FolderKanban } from "lucide-react";

export default function ProjectMapping() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Project Mapping</h1>
          <p className="text-muted-foreground">Map data entities to work management projects</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Mapping
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Source Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select source data" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="work_orders">Work Orders (ERP)</SelectItem>
                <SelectItem value="database">Mapped Database</SelectItem>
                <SelectItem value="query">Query Results</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground">
              Select the source data to map to projects. Each entity (e.g., Work Order) will become a project.
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Project Template</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select project template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="repair">Repair Work Order Template</SelectItem>
                <SelectItem value="maintenance">Maintenance Template</SelectItem>
                <SelectItem value="custom">Custom Template</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground">
              Choose a project template that defines how tasks/stages are created
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Field Mappings</CardTitle>
        </CardHeader>
        <CardContent>
          <TableRoot>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Source Field</TableHead>
                  <TableHead></TableHead>
                  <TableHead>Project Field</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">work_order_id</TableCell>
                  <TableCell>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </TableCell>
                  <TableCell>id</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">work_order_number</TableCell>
                  <TableCell>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </TableCell>
                  <TableCell>name</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">status</TableCell>
                  <TableCell>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </TableCell>
                  <TableCell>status</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableRoot>
        </CardContent>
      </Card>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Stage to Task Mapping</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground mb-4">
            Map ERP stages to project tasks. Each stage becomes a task in the project.
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Receiving", "Inspection", "Tear Down", "Repair", "Paint", "Assembly", "Test", "Ship"].map((stage) => (
              <div key={stage} className="flex items-center gap-2 p-3 border border-border rounded-lg">
                <FolderKanban className="h-4 w-4 text-muted-foreground" />
                <span>{stage}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground ml-auto" />
                <span className="text-muted-foreground">Task</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

