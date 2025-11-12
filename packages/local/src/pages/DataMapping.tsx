import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot } from "@ctesibius/meccs-ui";
import { Plus, ArrowRight } from "lucide-react";
import { databaseMappings, queries, getQueryById } from "../data/mockData";

export default function DataMapping() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Data Mapping</h1>
          <p className="text-muted-foreground">Map query results to database schemas</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Mapping
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Source Query</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a query" />
              </SelectTrigger>
              <SelectContent>
                {queries.map((query) => (
                  <SelectItem key={query.id} value={query.id}>
                    {query.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground">
              Select a query to map its results to a target database table
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Target Database</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select target table" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="projects">projects</SelectItem>
                <SelectItem value="tasks">tasks</SelectItem>
                <SelectItem value="labors">labors</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground">
              Choose the target database table for mapping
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
                  <TableHead>Target Field</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {databaseMappings[0]?.fieldMappings.map((mapping, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{mapping.source}</TableCell>
                    <TableCell>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </TableCell>
                    <TableCell>{mapping.target}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableRoot>
        </CardContent>
      </Card>
    </div>
  );
}

