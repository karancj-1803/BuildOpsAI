export type HealthStatus = 'On Track' | 'Delayed' | 'At Risk' | 'Completed';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TaskStatus = 'To Do' | 'In Progress' | 'In Review' | 'Completed';
export type UserRole = 'Project Manager' | 'Site Engineer' | 'Safety Officer' | 'Executive' | 'Subcontractor';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  department: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  location: string;
  startDate: string;
  targetEndDate: string;
  budget: number;
  spent: number;
  progress: number;
  status: HealthStatus;
  manager: string;
  activeWorkforce: number;
  delayedTasksCount: number;
}

export interface TaskItem {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  assignee: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  category: string;
}

export interface BudgetItem {
  id: string;
  projectId: string;
  category: string;
  allocated: number;
  spent: number;
  committed: number;
  variance: number;
}

export interface SafetyIncident {
  id: string;
  projectId: string;
  projectName: string;
  date: string;
  severity: 'Minor' | 'Moderate' | 'Severe' | 'Near Miss';
  title: string;
  status: 'Open' | 'Under Investigation' | 'Resolved';
  inspector: string;
}

export interface DocumentItem {
  id: string;
  projectId: string;
  title: string;
  category: 'Blueprint' | 'Contract' | 'Permit' | 'Safety Log' | 'Invoice';
  size: string;
  updatedAt: string;
  author: string;
  version: string;
}

export interface AIInsight {
  id: string;
  projectId: string;
  projectName: string;
  type: 'Risk Alert' | 'Cost Optimization' | 'Schedule Delay' | 'Safety Recommendation';
  impact: 'High' | 'Medium' | 'Low';
  title: string;
  description: string;
  createdAt: string;
  recommendedAction: string;
}
