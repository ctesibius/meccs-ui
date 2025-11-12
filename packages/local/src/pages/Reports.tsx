import { Card, CardContent, CardHeader, CardTitle, DonutChart, BarChart, BarList } from "@ctesibius/meccs-ui";
import {
  projectStatusDistribution,
  laborUtilization,
  projectProgressOverTime,
} from "../data/mockData";

export default function Reports() {
  const barListData = laborUtilization.map((item, idx) => ({
    name: item.name,
    value: item.utilization,
    key: `labor-${idx}`,
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-muted-foreground">Analytics and insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Project Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center">
              <DonutChart
                data={projectStatusDistribution}
                category="name"
                value="value"
                colors={["primary", "blue", "green", "yellow"]}
                variant="donut"
                label="Projects"
                showLabel={true}
                valueFormatter={(value) => `${value} projects`}
                className="h-64 w-64"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Labor Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <BarList
              data={barListData}
              valueFormatter={(value) => `${value}%`}
              showPercentage={true}
              sortOrder="descending"
            />
          </CardContent>
        </Card>

        <Card className="glass-effect lg:col-span-2">
          <CardHeader>
            <CardTitle>Project Progress Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChart
              data={projectProgressOverTime}
              index="month"
              categories={["completed", "inProgress", "pending"]}
              colors={["green", "blue", "yellow"]}
              stack={true}
              valueFormatter={(value) => `${value} projects`}
              className="h-80"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

