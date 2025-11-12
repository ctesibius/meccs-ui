/**
 * Mock data for local development app
 * Includes data resources, queries, databases, projects (from Work Orders), tasks, labors, etc.
 */

// Random number generator
let seed = 12345;
function random() {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

function randomInt(min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

// Data Resources
export interface DataResource {
  id: string;
  name: string;
  type: "ERP" | "Database" | "API";
  connectionString: string;
  status: "connected" | "disconnected" | "error";
  lastSync: string;
  description?: string;
}

export const dataResources: DataResource[] = [
  {
    id: "1",
    name: "ERP System - Production",
    type: "ERP",
    connectionString: "erp://production.company.com",
    status: "connected",
    lastSync: "2 minutes ago",
    description: "Main ERP system for production orders",
  },
  {
    id: "2",
    name: "PostgreSQL - Analytics",
    type: "Database",
    connectionString: "postgresql://analytics.db:5432",
    status: "connected",
    lastSync: "1 hour ago",
    description: "Analytics database",
  },
  {
    id: "3",
    name: "REST API - Inventory",
    type: "API",
    connectionString: "https://api.inventory.com/v1",
    status: "connected",
    lastSync: "5 minutes ago",
    description: "Inventory management API",
  },
  {
    id: "4",
    name: "MySQL - Legacy",
    type: "Database",
    connectionString: "mysql://legacy.db:3306",
    status: "disconnected",
    lastSync: "Never",
    description: "Legacy system database",
  },
];

// Queries
export interface Query {
  id: string;
  name: string;
  dataResourceId: string;
  sql: string;
  lastRun?: string;
  resultCount?: number;
}

export const queries: Query[] = [
  {
    id: "1",
    name: "Get Active Work Orders",
    dataResourceId: "1",
    sql: "SELECT * FROM work_orders WHERE status = 'active'",
    lastRun: "10 minutes ago",
    resultCount: 15,
  },
  {
    id: "2",
    name: "Get Work Orders by Department",
    dataResourceId: "1",
    sql: "SELECT * FROM work_orders WHERE department = 'Repair' ORDER BY created_date DESC",
    lastRun: "1 hour ago",
    resultCount: 8,
  },
  {
    id: "3",
    name: "Get Inventory Levels",
    dataResourceId: "3",
    sql: "SELECT * FROM inventory WHERE quantity < reorder_level",
    lastRun: "30 minutes ago",
    resultCount: 12,
  },
];

// Database Mappings
export interface DatabaseMapping {
  id: string;
  name: string;
  queryId: string;
  targetTable: string;
  fieldMappings: { source: string; target: string }[];
}

export const databaseMappings: DatabaseMapping[] = [
  {
    id: "1",
    name: "Work Orders to Projects",
    queryId: "1",
    targetTable: "projects",
    fieldMappings: [
      { source: "work_order_id", target: "id" },
      { source: "work_order_number", target: "name" },
      { source: "status", target: "status" },
      { source: "created_date", target: "created_date" },
    ],
  },
];

// Projects (from Work Orders)
export interface Project {
  id: string;
  name: string;
  sourceType: "work_order" | "manual";
  sourceId?: string;
  status: "active" | "in-review" | "completed" | "on-hold" | "archived";
  progress: number;
  teamMembers: string[];
  stakeholders: string[];
  startDate: string;
  dueDate: string;
  lastUpdated: string;
  description?: string;
}

export const erpStages = [
  "Receiving",
  "Inspection",
  "Tear Down",
  "Repair",
  "Paint",
  "Assembly",
  "Test",
  "Ship",
];

export const projects: Project[] = Array.from({ length: 15 }, (_, i) => {
  const workOrderId = `WO-${String(i + 1).padStart(5, "0")}`;
  const status: Project["status"] = randomChoice([
    "active",
    "in-review",
    "completed",
    "on-hold",
  ]);
  const progress = status === "completed" ? 100 : randomInt(0, 95);
  const teamMembers = ["JD", "SM", "AL", "JS", "MC", "ED"]
    .sort(() => random() - 0.5)
    .slice(0, randomInt(2, 4));

  return {
    id: String(i + 1),
    name: `Work Order ${workOrderId}`,
    sourceType: "work_order",
    sourceId: workOrderId,
    status,
    progress,
    teamMembers,
    stakeholders: ["Client Corp", "Management"],
    startDate: new Date(Date.now() - randomInt(0, 30) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    dueDate: new Date(Date.now() + randomInt(5, 60) * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    lastUpdated: `${randomInt(1, 24)} hours ago`,
    description: `Repair work order for equipment ${workOrderId}`,
  };
});

// Tasks (ERP Stages mapped to project tasks)
export interface Task {
  id: string;
  projectId: string;
  title: string;
  stage: string;
  assignee: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "in-progress" | "completed" | "blocked";
  dueDate: string;
  startDate?: string;
  completed: boolean;
  estimatedHours?: number;
  actualHours?: number;
}

export const tasks: Task[] = projects.flatMap((project, projectIdx) => {
  return erpStages.map((stage, stageIdx) => {
    const isCompleted = stageIdx < Math.floor((project.progress / 100) * erpStages.length);
    const status: Task["status"] = isCompleted
      ? "completed"
      : stageIdx === Math.floor((project.progress / 100) * erpStages.length)
        ? "in-progress"
        : "pending";

    return {
      id: `${project.id}-${stageIdx + 1}`,
      projectId: project.id,
      title: stage,
      stage,
      assignee: randomChoice(project.teamMembers),
      priority: randomChoice(["high", "medium", "low"] as const),
      status,
      dueDate: new Date(
        Date.now() + (stageIdx + 1) * 3 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      startDate: new Date(
        Date.now() + stageIdx * 3 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      completed: isCompleted,
      estimatedHours: randomInt(4, 16),
      actualHours: isCompleted ? randomInt(3, 18) : undefined,
    };
  });
});

// Labors
export interface Labor {
  id: string;
  name: string;
  initials: string;
  role: string;
  skills: string[];
  availability: number; // percentage
  currentAssignments: number;
  maxCapacity: number;
  hourlyRate?: number;
}

export const labors: Labor[] = [
  {
    id: "1",
    name: "John Doe",
    initials: "JD",
    role: "Senior Technician",
    skills: ["Repair", "Assembly", "Test"],
    availability: 85,
    currentAssignments: 3,
    maxCapacity: 5,
    hourlyRate: 45,
  },
  {
    id: "2",
    name: "Sarah Miller",
    initials: "SM",
    role: "Quality Inspector",
    skills: ["Inspection", "Test"],
    availability: 60,
    currentAssignments: 4,
    maxCapacity: 6,
    hourlyRate: 38,
  },
  {
    id: "3",
    name: "Alex Lee",
    initials: "AL",
    role: "Technician",
    skills: ["Receiving", "Tear Down", "Repair"],
    availability: 90,
    currentAssignments: 2,
    maxCapacity: 5,
    hourlyRate: 35,
  },
  {
    id: "4",
    name: "Jane Smith",
    initials: "JS",
    role: "Painter",
    skills: ["Paint"],
    availability: 70,
    currentAssignments: 3,
    maxCapacity: 4,
    hourlyRate: 32,
  },
  {
    id: "5",
    name: "Michael Chen",
    initials: "MC",
    role: "Logistics Coordinator",
    skills: ["Receiving", "Ship"],
    availability: 95,
    currentAssignments: 1,
    maxCapacity: 6,
    hourlyRate: 40,
  },
  {
    id: "6",
    name: "Emily Davis",
    initials: "ED",
    role: "Assembly Specialist",
    skills: ["Assembly", "Test"],
    availability: 80,
    currentAssignments: 3,
    maxCapacity: 5,
    hourlyRate: 36,
  },
];

// Activities
export interface Activity {
  id: string;
  projectId?: string;
  taskId?: string;
  action: string;
  user: string;
  timestamp: string;
  type: "project" | "task" | "comment" | "update";
}

export const activities: Activity[] = Array.from({ length: 20 }, (_, i) => {
  const actions = [
    "created project",
    "updated status",
    "assigned task",
    "completed task",
    "added comment",
    "updated progress",
  ];
  const users = ["John Doe", "Sarah Miller", "Alex Lee"];

  return {
    id: String(i + 1),
    projectId: String(randomInt(1, projects.length)),
    action: randomChoice(actions),
    user: randomChoice(users),
    timestamp: `${randomInt(1, 72)} hours ago`,
    type: randomChoice(["project", "task", "update"] as const),
  };
});

// Chart data
export const projectStatusDistribution = [
  { name: "Active", value: projects.filter((p) => p.status === "active").length },
  {
    name: "In Review",
    value: projects.filter((p) => p.status === "in-review").length,
  },
  {
    name: "Completed",
    value: projects.filter((p) => p.status === "completed").length,
  },
  { name: "On Hold", value: projects.filter((p) => p.status === "on-hold").length },
];

export const laborUtilization = labors.map((labor) => ({
  name: labor.name,
  utilization: Math.round((labor.currentAssignments / labor.maxCapacity) * 100),
  available: labor.availability,
}));

export const projectProgressOverTime = Array.from({ length: 12 }, (_, i) => {
  const month = new Date(2024, i, 1).toLocaleString("default", {
    month: "short",
  });
  return {
    month,
    completed: randomInt(2, 8),
    inProgress: randomInt(5, 12),
    pending: randomInt(1, 5),
  };
});

// Helper functions
export const getProjectById = (id: string) =>
  projects.find((p) => p.id === id);

export const getTasksByProjectId = (projectId: string) =>
  tasks.filter((t) => t.projectId === projectId);

export const getLaborById = (id: string) => labors.find((l) => l.id === id);

export const getDataResourceById = (id: string) =>
  dataResources.find((r) => r.id === id);

export const getQueryById = (id: string) => queries.find((q) => q.id === id);

