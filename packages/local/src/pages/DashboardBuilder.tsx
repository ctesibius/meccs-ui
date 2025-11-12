import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";
import { Plus, LayoutDashboard } from "lucide-react";

export default function DashboardBuilder() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Builder</h1>
          <p className="text-muted-foreground">Create custom dashboards with widgets and components</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Dashboard
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="glass-effect lg:col-span-3">
          <CardHeader>
            <CardTitle>Dashboard Canvas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-96 flex items-center justify-center border border-border rounded-lg bg-muted/50">
              <div className="text-center space-y-2">
                <LayoutDashboard className="h-12 w-12 mx-auto text-muted-foreground" />
                <p className="text-muted-foreground">Drag and drop widgets to build your dashboard</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Widgets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              Chart Widget
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Metric Card
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Data Table
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Progress Bar
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Activity Feed
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Calendar
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Dashboard Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Dashboard Name</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select dashboard" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="executive">Executive Dashboard</SelectItem>
                <SelectItem value="operations">Operations Dashboard</SelectItem>
                <SelectItem value="analytics">Analytics Dashboard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

