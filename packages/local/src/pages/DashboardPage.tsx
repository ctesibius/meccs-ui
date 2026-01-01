import { MetricCard } from "@ctesibius/meccs-ui";
import { Users, TrendingUp, DollarSign } from "lucide-react";

export const DashboardPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Welcome to Your Dashboard</h1>
      <p className="text-base text-muted-foreground mb-6">
        Overview of your key metrics and performance indicators.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          value="1,234"
          label="Total Users"
          icon={Users}
          trend="up"
          change="+12.5%"
          variant="primary"
          sparklineData={[
            { date: "2024-01", value: 1000 },
            { date: "2024-02", value: 1050 },
            { date: "2024-03", value: 1100 },
            { date: "2024-04", value: 1150 },
            { date: "2024-05", value: 1200 },
            { date: "2024-06", value: 1234 },
          ]}
        />
        <MetricCard
          value="$45,231"
          label="Revenue"
          icon={DollarSign}
          trend="up"
          change="+8.2%"
          variant="success"
          sparklineData={[
            { date: "2024-01", value: 40000 },
            { date: "2024-02", value: 41000 },
            { date: "2024-03", value: 42000 },
            { date: "2024-04", value: 43000 },
            { date: "2024-05", value: 44000 },
            { date: "2024-06", value: 45231 },
          ]}
        />
        <MetricCard
          value="89.2%"
          label="Growth Rate"
          icon={TrendingUp}
          trend="up"
          change="+2.1%"
          variant="info"
          sparklineData={[
            { date: "2024-01", value: 85 },
            { date: "2024-02", value: 86 },
            { date: "2024-03", value: 87 },
            { date: "2024-04", value: 88 },
            { date: "2024-05", value: 88.5 },
            { date: "2024-06", value: 89.2 },
          ]}
        />
      </div>
    </div>
  );
};

