import { Project, TaskItem, BudgetItem, SafetyIncident, DocumentItem, AIInsight } from '../types';
import { apiFetch } from './api';

/**
 * Enterprise Service Layer linked directly to FastAPI Backend.
 * Includes graceful fallbacks so the UI remains operational offline or during development.
 */

// Initial fallback sample dataset
export const initialProjects: Project[] = [
  {
    id: 'proj-01',
    name: 'Apex Tower Phase II',
    code: 'PRJ-2026-001',
    location: 'Austin, TX',
    startDate: '2025-09-01',
    targetEndDate: '2027-03-15',
    budget: 45000000,
    spent: 28400000,
    progress: 63,
    status: 'On Track',
    manager: 'Marcus Vance',
    activeWorkforce: 142,
    delayedTasksCount: 2,
  },
  {
    id: 'proj-02',
    name: 'Metropolitan Transit Hub',
    code: 'PRJ-2026-002',
    location: 'Chicago, IL',
    startDate: '2025-04-10',
    targetEndDate: '2026-11-30',
    budget: 82000000,
    spent: 61500000,
    progress: 75,
    status: 'At Risk',
    manager: 'Elena Rostova',
    activeWorkforce: 210,
    delayedTasksCount: 5,
  },
  {
    id: 'proj-03',
    name: 'Green Energy Solar Plant',
    code: 'PRJ-2026-003',
    location: 'Phoenix, AZ',
    startDate: '2026-01-15',
    targetEndDate: '2026-12-20',
    budget: 24000000,
    spent: 9800000,
    progress: 41,
    status: 'On Track',
    manager: 'David Chen',
    activeWorkforce: 85,
    delayedTasksCount: 0,
  },
  {
    id: 'proj-04',
    name: 'Harbor Gateway Medical Center',
    code: 'PRJ-2026-004',
    location: 'Seattle, WA',
    startDate: '2025-11-01',
    targetEndDate: '2027-06-30',
    budget: 115000000,
    spent: 42000000,
    progress: 36,
    status: 'Delayed',
    manager: 'Sarah Jenkins',
    activeWorkforce: 175,
    delayedTasksCount: 8,
  },
  {
    id: 'proj-05',
    name: 'Logistics Park Warehouses',
    code: 'PRJ-2026-005',
    location: 'Dallas, TX',
    startDate: '2025-06-01',
    targetEndDate: '2026-05-15',
    budget: 18500000,
    spent: 18100000,
    progress: 98,
    status: 'Completed',
    manager: 'Robert Taylor',
    activeWorkforce: 18,
    delayedTasksCount: 0,
  }
];

export const initialTasks: TaskItem[] = [
  {
    id: 'task-101',
    projectId: 'proj-01',
    projectName: 'Apex Tower Phase II',
    title: 'Pour Concrete Core - Floors 22-25',
    assignee: 'Structural Engineering Team',
    dueDate: '2026-08-05',
    priority: 'Critical',
    status: 'In Progress',
    category: 'Structural',
  },
  {
    id: 'task-102',
    projectId: 'proj-02',
    projectName: 'Metropolitan Transit Hub',
    title: 'HVAC Duct Installation Inspection',
    assignee: 'MEP Subcontractors',
    dueDate: '2026-07-30',
    priority: 'High',
    status: 'To Do',
    category: 'MEP',
  },
  {
    id: 'task-103',
    projectId: 'proj-04',
    projectName: 'Harbor Gateway Medical Center',
    title: 'Foundation Piling Load Verification',
    assignee: 'Geotechnical Labs',
    dueDate: '2026-07-26',
    priority: 'Critical',
    status: 'In Progress',
    category: 'Foundation',
  }
];

export const initialBudget: BudgetItem[] = [
  { id: 'b-1', projectId: 'proj-01', category: 'Foundation & Earthworks', allocated: 8500000, spent: 8400000, committed: 100000, variance: 0 },
  { id: 'b-2', projectId: 'proj-01', category: 'Structural Concrete & Steel', allocated: 18000000, spent: 12200000, committed: 4500000, variance: 1300000 },
  { id: 'b-3', projectId: 'proj-01', category: 'MEP Services', allocated: 10500000, spent: 4800000, committed: 4200000, variance: 1500000 },
  { id: 'b-4', projectId: 'proj-01', category: 'Facade & Enclosure', allocated: 5000000, spent: 2100000, committed: 2400000, variance: 500000 },
  { id: 'b-5', projectId: 'proj-01', category: 'Interior Fit-out', allocated: 3000000, spent: 900000, committed: 1100000, variance: 1000000 }
];

export const initialSafetyIncidents: SafetyIncident[] = [
  {
    id: 'sec-01',
    projectId: 'proj-02',
    projectName: 'Metropolitan Transit Hub',
    date: '2026-07-22',
    severity: 'Near Miss',
    title: 'Unsecured Scaffold Board at Level 4',
    status: 'Resolved',
    inspector: 'Safety Cmdr. Alan Vance',
  },
  {
    id: 'sec-02',
    projectId: 'proj-04',
    projectName: 'Harbor Gateway Medical Center',
    date: '2026-07-20',
    severity: 'Minor',
    title: 'Minor Hand Abrasion during Rebar handling',
    status: 'Resolved',
    inspector: 'Maria Santos',
  }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'doc-01',
    projectId: 'proj-01',
    title: 'Apex_Tower_Structural_Drawing_Rev4.pdf',
    category: 'Blueprint',
    size: '14.2 MB',
    updatedAt: '2026-07-24',
    author: 'Marcus Vance',
    version: 'v4.2',
  },
  {
    id: 'doc-02',
    projectId: 'proj-02',
    title: 'Chicago_Transit_Prime_Subcontract_2026.pdf',
    category: 'Contract',
    size: '4.8 MB',
    updatedAt: '2026-07-18',
    author: 'Elena Rostova',
    version: 'v1.0',
  }
];

export const initialAIInsights: AIInsight[] = [
  {
    id: 'ai-01',
    projectId: 'proj-04',
    projectName: 'Harbor Gateway Medical Center',
    type: 'Schedule Delay',
    impact: 'High',
    title: 'Foundation Piling Risk Detected',
    description: 'Soil moisture data indicates potential 12-day delay in foundation curing if current rainfall pattern continues.',
    createdAt: '2026-07-27',
    recommendedAction: 'Deploy high-capacity soil dewatering pumps and resequence grid B foundation poured sections.',
  },
  {
    id: 'ai-02',
    projectId: 'proj-02',
    projectName: 'Metropolitan Transit Hub',
    type: 'Cost Optimization',
    impact: 'Medium',
    title: 'Steel Procurement Price Arbitrage',
    description: 'Regional structural steel prices in Illinois dropped 4.2%. Bulk locking Q3 order can save approx $140,000.',
    createdAt: '2026-07-26',
    recommendedAction: 'Issue advance purchase order to Midwestern Steel Fabrication Inc.',
  }
];

/**
 * FastAPI API Call Wrappers
 */
export async function getProjectsApi(): Promise<Project[]> {
  try {
    const data = await apiFetch<any[]>('/projects');
    if (Array.isArray(data) && data.length > 0) {
      return data.map((p) => ({
        id: p.id,
        name: p.name,
        code: p.code,
        location: p.location,
        startDate: p.start_date,
        targetEndDate: p.target_end_date,
        budget: Number(p.budget),
        spent: Number(p.spent || 0),
        progress: p.progress || 0,
        status: p.status,
        manager: p.manager?.full_name || 'Marcus Vance',
        activeWorkforce: p.active_workforce || 0,
        delayedTasksCount: 0,
      }));
    }
  } catch (err) {
    console.log('FastAPI offline, using static initial projects:', err);
  }
  return initialProjects;
}

export async function createProjectApi(newProj: Partial<Project>): Promise<Project> {
  try {
    const payload = {
      name: newProj.name,
      code: newProj.code,
      location: newProj.location,
      start_date: newProj.startDate,
      target_end_date: newProj.targetEndDate,
      budget: newProj.budget,
      status: newProj.status,
      active_workforce: newProj.activeWorkforce,
    };
    const res = await apiFetch<any>('/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return {
      id: res.id,
      name: res.name,
      code: res.code,
      location: res.location,
      startDate: res.start_date,
      targetEndDate: res.target_end_date,
      budget: Number(res.budget),
      spent: Number(res.spent || 0),
      progress: res.progress || 0,
      status: res.status,
      manager: 'Marcus Vance',
      activeWorkforce: res.active_workforce || 0,
      delayedTasksCount: 0,
    };
  } catch (err) {
    console.log('FastAPI offline, returning local object:', err);
    return newProj as Project;
  }
}
