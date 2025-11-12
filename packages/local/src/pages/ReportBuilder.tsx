import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Input, Label, Textarea } from "@ctesibius/meccs-ui";
import { Plus, Save } from "lucide-react";

export default function ReportBuilder() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Report Builder</h1>
          <p className="text-muted-foreground">Build custom reports from queries or project data</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Save className="mr-2 h-4 w-4" />
            Save Report
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-effect lg:col-span-2">
          <CardHeader>
            <CardTitle>Report Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="report-name">Report Name</Label>
              <Input id="report-name" placeholder="Project Status Report" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="data-source">Data Source</Label>
              <Select>
                <SelectTrigger id="data-source">
                  <SelectValue placeholder="Select data source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="query">Query Results</SelectItem>
                  <SelectItem value="projects">Projects</SelectItem>
                  <SelectItem value="tasks">Tasks</SelectItem>
                  <SelectItem value="labors">Labors</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="report-description">Description</Label>
              <Textarea
                id="report-description"
                placeholder="Describe what this report shows..."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Chart Components</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              Bar Chart
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Line Chart
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Area Chart
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Donut Chart
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Table
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Card Metric
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center border border-border rounded-lg bg-muted/50">
            <p className="text-muted-foreground">Drag and drop components to build your report</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

