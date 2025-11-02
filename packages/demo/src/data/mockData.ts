/**
 * Consolidated mock data for the demo application
 * Includes projects, tasks, team members, activities, and chart data
 * Data is randomly generated for testing different chart scenarios
 */

// Random number generator with seed for consistent results
let seed = 12345;
function random() {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

function randomInt(min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number) {
  return random() * (max - min) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[randomInt(0, arr.length - 1)];
}

export interface Project {
  id: string;
  name: string;
  status: "active" | "in-review" | "completed" | "on-hold" | "archived";
  progress: number;
  teamMembers: string[];
  dueDate: string;
  lastUpdated: string;
  owner?: string;
  description?: string;
  cost?: string;
  region?: string;
  capacity?: string;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: "high" | "medium" | "low";
  dueDate: string;
  completed: boolean;
  projectId?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  avatar?: string;
}

export interface Activity {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  type: "project" | "task" | "comment" | "update";
}

// Generate random projects
const projectNames = [
  "E-commerce Platform", "Mobile App Redesign", "API Documentation",
  "Dashboard Redesign", "User Authentication", "Legacy System Migration",
  "Performance Optimization", "Feature Development", "Cloud Migration",
  "Security Audit", "Database Optimization", "UI Component Library",
  "Analytics Dashboard", "Payment Integration", "Content Management System"
];

const statuses: Project["status"][] = ["active", "in-review", "completed", "on-hold", "archived"];
const owners = ["John Doe", "Sarah Miller", "Alex Lee", "Jane Smith", "Michael Chen", "Emily Davis"];
const regions = ["US-West", "US-East", "EU-Central", "EU-West", "Asia-Pacific"];
const teamInitials = ["JD", "SM", "AL", "JS", "MC", "ED"];

export const allProjects: Project[] = Array.from({ length: 20 }, (_, i) => {
  const status = randomChoice(statuses);
  const progress = status === "completed" || status === "archived" ? 100 : randomInt(0, 95);
  const numMembers = randomInt(1, 5);
  const selectedMembers = teamInitials
    .sort(() => random() - 0.5)
    .slice(0, numMembers);

  const daysAgo = randomInt(0, 90);
  const lastUpdated = daysAgo === 0 ? "just now" :
                     daysAgo === 1 ? "1 hour ago" :
                     daysAgo < 24 ? `${daysAgo} hours ago` :
                     daysAgo < 48 ? "1 day ago" :
                     `${Math.floor(daysAgo / 24)} days ago`;

  return {
    id: String(i + 1),
    name: randomChoice(projectNames) + (i > 9 ? ` ${i - 9}` : ""),
    status,
    progress,
    teamMembers: selectedMembers,
    dueDate: new Date(Date.now() + randomInt(-30, 60) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    lastUpdated,
    owner: randomChoice(owners),
    description: `Project description for ${randomChoice(["full-stack", "frontend", "backend", "mobile", "desktop"])} application`,
    cost: `$${randomInt(5000, 150000).toLocaleString()}`,
    region: randomChoice(regions),
    capacity: `${randomInt(20, 100)}%`,
  };
});

// Generate random tasks
const taskTemplates = [
  "Review pull request",
  "Update documentation",
  "Fix bug in",
  "Design new",
  "Write unit tests for",
  "Code review session",
  "Deploy to",
  "Optimize performance of",
  "Add feature to",
  "Refactor code in"
];

const priorities: Task["priority"][] = ["high", "medium", "low"];
const dueDates = ["Today", "Tomorrow", "This week", "Next week", "This month"];

export const allTasks: Task[] = Array.from({ length: 15 }, (_, i) => {
  const completed = random() > 0.4;
  return {
    id: String(i + 1),
    title: `${randomChoice(taskTemplates)} ${randomChoice(["#1234", "module", "feature", "component"])}`,
    assignee: randomChoice(owners),
    priority: randomChoice(priorities),
    dueDate: randomChoice(dueDates),
    completed,
    projectId: String(randomInt(1, allProjects.length)),
  };
});

// Team members data
export const allTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    initials: "JD",
    role: "Senior Developer",
    avatar: "/avatar.png",
  },
  {
    id: "2",
    name: "Sarah Miller",
    initials: "SM",
    role: "UI/UX Designer",
  },
  {
    id: "3",
    name: "Alex Lee",
    initials: "AL",
    role: "Full Stack Developer",
  },
  {
    id: "4",
    name: "Jane Smith",
    initials: "JS",
    role: "Product Manager",
  },
  {
    id: "5",
    name: "Michael Chen",
    initials: "MC",
    role: "DevOps Engineer",
  },
  {
    id: "6",
    name: "Emily Davis",
    initials: "ED",
    role: "QA Engineer",
  },
];

// Generate random activities
const actionTemplates = [
  "created new project",
  "completed task",
  "added comment to",
  "updated project progress",
  "archived completed project",
  "changed status of",
  "assigned task to",
  "reviewed code in",
  "deployed",
  "updated documentation for"
];

const activityTypes: Activity["type"][] = ["project", "task", "comment", "update"];

export const allActivities: Activity[] = Array.from({ length: 10 }, (_, i) => {
  const hoursAgo = randomInt(1, 72);
  const timestamp = hoursAgo === 1 ? "1 hour ago" :
                    hoursAgo < 24 ? `${hoursAgo} hours ago` :
                    hoursAgo < 48 ? "1 day ago" :
                    `${Math.floor(hoursAgo / 24)} days ago`;

  return {
    id: String(i + 1),
    action: randomChoice(actionTemplates),
    user: randomChoice(owners),
    timestamp,
    type: randomChoice(activityTypes),
  };
});

// Generate random chart data with various scenarios
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const projectProgressOverTime = Array.from({ length: 12 }, (_, i) => {
  // Generate varied data with some trends
  const baseCompleted = 5 + i * 0.5;
  const baseInProgress = 4 + Math.sin(i * 0.5) * 2;
  const basePending = 2 - i * 0.1;

  return {
    month: months[i % 12],
    completed: Math.max(0, Math.round(baseCompleted + randomInt(-2, 3))),
    inProgress: Math.max(0, Math.round(baseInProgress + randomInt(-2, 2))),
    pending: Math.max(0, Math.round(basePending + randomInt(-1, 2))),
  };
});

export const taskCompletionData = Array.from({ length: 10 }, (_, i) => {
  // Generate data with some variation and trend
  const base = 40 + i * 2 + Math.sin(i * 0.8) * 5;
  return {
    week: `Week ${i + 1}`,
    tasks: Math.max(0, Math.round(base + randomInt(-8, 10))),
  };
});

export const teamWorkloadData = allTeamMembers.map((member) => ({
  name: member.name,
  workload: randomInt(20, 45),
}));

export const projectStatusDistribution = [
  { name: "Active", value: allProjects.filter(p => p.status === "active").length },
  { name: "In Review", value: allProjects.filter(p => p.status === "in-review").length },
  { name: "Completed", value: allProjects.filter(p => p.status === "completed").length },
  { name: "On Hold", value: allProjects.filter(p => p.status === "on-hold").length },
  { name: "Archived", value: allProjects.filter(p => p.status === "archived").length },
];

// Top projects by progress - varied progress values
export const topProjectsByProgress = allProjects
  .filter(p => p.status === "active" || p.status === "in-review")
  .sort((a, b) => b.progress - a.progress)
  .slice(0, 8)
  .map(p => ({
    name: p.name.length > 25 ? p.name.substring(0, 22) + "..." : p.name,
    value: p.progress,
  }));

// Additional test data for different chart scenarios
export const revenueData = Array.from({ length: 6 }, (_, i) => ({
  month: months[i],
  revenue: randomInt(10000, 100000),
  expenses: randomInt(5000, 80000),
  profit: 0, // Will be calculated
})).map(item => ({
  ...item,
  profit: item.revenue - item.expenses,
}));

export const userGrowthData = Array.from({ length: 24 }, (_, i) => ({
  period: `M${i + 1}`,
  newUsers: randomInt(50, 500),
  returningUsers: randomInt(200, 2000),
  churnedUsers: randomInt(10, 100),
}));

export const performanceMetrics = Array.from({ length: 12 }, (_, i) => ({
  metric: `Metric ${String.fromCharCode(65 + i)}`,
  value: randomInt(10, 100),
  target: 75,
  variance: 0, // Will be calculated
})).map(item => ({
  ...item,
  variance: item.value - item.target,
}));

// Helper functions to filter projects
export const getActiveProjects = () =>
  allProjects.filter((p) => p.status === "active");

export const getArchivedProjects = () =>
  allProjects.filter((p) => p.status === "archived");

export const getCompletedProjects = () =>
  allProjects.filter((p) => p.status === "completed");

export const getInReviewProjects = () =>
  allProjects.filter((p) => p.status === "in-review");

export const getOnHoldProjects = () =>
  allProjects.filter((p) => p.status === "on-hold");

// Legacy exports for backward compatibility
export const mockProjects = allProjects;
export const mockTasks = allTasks;
export const mockTeamMembers = allTeamMembers;
export const mockActivities = allActivities;
