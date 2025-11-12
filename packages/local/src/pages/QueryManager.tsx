import { Card, CardContent, CardHeader, CardTitle, Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot, Badge } from "@ctesibius/meccs-ui";
import { Plus, Play, Database } from "lucide-react";
import { queries, getDataResourceById } from "../data/mockData";

export default function QueryManager() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Query Manager</h1>
          <p className="text-muted-foreground">Build and manage queries on your data sources</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Query
        </Button>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Saved Queries</CardTitle>
        </CardHeader>
        <CardContent>
          <TableRoot>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Query Name</TableHead>
                  <TableHead>Data Source</TableHead>
                  <TableHead>SQL</TableHead>
                  <TableHead>Last Run</TableHead>
                  <TableHead>Results</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {queries.map((query) => {
                  const resource = getDataResourceById(query.dataResourceId);
                  return (
                    <TableRow key={query.id}>
                      <TableCell className="font-medium">{query.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Database className="h-4 w-4 text-muted-foreground" />
                          <span>{resource?.name || "Unknown"}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm font-mono">
                        {query.sql}
                      </TableCell>
                      <TableCell>{query.lastRun || "Never"}</TableCell>
                      <TableCell>
                        {query.resultCount !== undefined ? (
                          <Badge variant="secondary">{query.resultCount} rows</Badge>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableRoot>
        </CardContent>
      </Card>
    </div>
  );
}

