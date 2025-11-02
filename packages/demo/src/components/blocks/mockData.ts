export interface Project {
  id: string;
  name: string;
  status: 'active' | 'in-review' | 'completed' | 'on-hold';
  progress: number;
  teamMembers: string[];
  dueDate: string;
  lastUpdated: string;
}

export interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  completed: boolean;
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
  type: 'project' | 'task' | 'comment' | 'update';
}

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    status: 'active',
    progress: 78,
    teamMembers: ['JD', 'SM', 'AL'],
    dueDate: '2024-02-15',
    lastUpdated: '2 hours ago'
  },
  {
    id: '2',
    name: 'Mobile App Redesign',
    status: 'in-review',
    progress: 45,
    teamMembers: ['SM', 'AL'],
    dueDate: '2024-02-20',
    lastUpdated: '1 day ago'
  },
  {
    id: '3',
    name: 'API Documentation',
    status: 'completed',
    progress: 100,
    teamMembers: ['JD'],
    dueDate: '2024-01-30',
    lastUpdated: '3 days ago'
  },
  {
    id: '4',
    name: 'Dashboard Redesign',
    status: 'active',
    progress: 62,
    teamMembers: ['JD', 'SM'],
    dueDate: '2024-02-25',
    lastUpdated: '5 hours ago'
  },
  {
    id: '5',
    name: 'User Authentication',
    status: 'active',
    progress: 90,
    teamMembers: ['AL'],
    dueDate: '2024-02-10',
    lastUpdated: '1 hour ago'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Review pull request #1234',
    assignee: 'Ctesibius Wechsler',
    priority: 'high',
    dueDate: 'Today',
    completed: false
  },
  {
    id: '2',
    title: 'Update project documentation',
    assignee: 'Sarah Miller',
    priority: 'medium',
    dueDate: 'Today',
    completed: false
  },
  {
    id: '3',
    title: 'Fix login bug',
    assignee: 'Alex Lee',
    priority: 'high',
    dueDate: 'Today',
    completed: true
  },
  {
    id: '4',
    title: 'Design new feature mockups',
    assignee: 'Ctesibius Wechsler',
    priority: 'medium',
    dueDate: 'Today',
    completed: false
  },
  {
    id: '5',
    title: 'Team standup meeting',
    assignee: 'All',
    priority: 'low',
    dueDate: 'Today',
    completed: true
  }
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Ctesibius Wechsler',
    initials: 'CW',
    role: 'Senior Developer',
    avatar: '/avatar.png'
  },
  {
    id: '2',
    name: 'Sarah Miller',
    initials: 'SM',
    role: 'Product Designer',
    avatar: '/placeholder.svg'
  },
  {
    id: '3',
    name: 'Alex Lee',
    initials: 'AL',
    role: 'Frontend Developer',
    avatar: '/placeholder.svg'
  }
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    action: 'completed task "Fix login bug"',
    user: 'Alex Lee',
    timestamp: '2 hours ago',
    type: 'task'
  },
  {
    id: '2',
    action: 'updated progress on "E-commerce Platform"',
    user: 'Ctesibius Wechsler',
    timestamp: '3 hours ago',
    type: 'project'
  },
  {
    id: '3',
    action: 'added comment to "Mobile App Redesign"',
    user: 'Sarah Miller',
    timestamp: '5 hours ago',
    type: 'comment'
  },
  {
    id: '4',
    action: 'created new project "Dashboard Redesign"',
    user: 'Ctesibius Wechsler',
    timestamp: '1 day ago',
    type: 'project'
  },
  {
    id: '5',
    action: 'updated "User Authentication" status',
    user: 'Alex Lee',
    timestamp: '1 day ago',
    type: 'update'
  }
];

// Chart data
export const projectProgressData = [
  { month: 'Jan', completed: 3, inProgress: 5, pending: 2 },
  { month: 'Feb', completed: 5, inProgress: 4, pending: 1 },
  { month: 'Mar', completed: 7, inProgress: 3, pending: 2 },
  { month: 'Apr', completed: 8, inProgress: 5, pending: 1 }
];

export const taskCompletionData = [
  { week: 'Week 1', tasks: 45 },
  { week: 'Week 2', tasks: 52 },
  { week: 'Week 3', tasks: 48 },
  { week: 'Week 4', tasks: 61 }
];

export const teamWorkloadData = [
  { name: 'Ctesibius Wechsler', workload: 35 },
  { name: 'Sarah Miller', workload: 28 },
  { name: 'Alex Lee', workload: 37 }
];

