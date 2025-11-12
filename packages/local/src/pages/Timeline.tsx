import { Card, CardContent, CardHeader, CardTitle } from "@ctesibius/meccs-ui";
import { projects } from "../data/mockData";

export default function Timeline() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Timeline</h1>
        <p className="text-muted-foreground">Gantt chart view across all projects</p>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Project Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center border border-border rounded-lg bg-muted/50">
            <p className="text-muted-foreground">
              Gantt chart visualization - {projects.length} projects loaded
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

