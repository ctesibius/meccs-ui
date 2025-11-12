import { Card, CardContent, CardHeader, CardTitle, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRoot, Badge, Progress, Avatar, AvatarFallback, Button } from "@ctesibius/meccs-ui";
import { Plus, User } from "lucide-react";
import { labors } from "../data/mockData";

export default function Labors() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Labors</h1>
          <p className="text-muted-foreground">Labor and resource management</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Labor
        </Button>
      </div>

      <Card className="glass-effect">
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <TableRoot>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Skills</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Hourly Rate</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {labors.map((labor) => (
                  <TableRow key={labor.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{labor.initials}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{labor.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{labor.role}</TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {labor.skills.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {labor.skills.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{labor.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 w-32">
                        <Progress value={labor.availability} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">
                          {labor.availability}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {labor.currentAssignments} / {labor.maxCapacity}
                      </span>
                    </TableCell>
                    <TableCell>
                      {labor.hourlyRate ? `$${labor.hourlyRate}/hr` : "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <User className="h-4 w-4" />
                      </Button>
                    </TableCell>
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

