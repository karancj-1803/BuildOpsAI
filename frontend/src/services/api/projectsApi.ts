import { apiClient } from './client';
import { Project } from '../../types';

export interface CreateProjectPayload {
  name: string;
  code: string;
  location: string;
  start_date: string;
  target_end_date: string;
  budget: number;
  status: string;
  active_workforce: number;
}

export const projectsApi = {
  getProjects: async (): Promise<Project[]> => {
    const res = await apiClient.get<any[]>('/projects');
    return res.data.map((p) => ({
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
  },

  getProject: async (id: string): Promise<Project> => {
    const res = await apiClient.get<any>(`/projects/${id}`);
    const p = res.data;
    return {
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
    };
  },

  createProject: async (payload: CreateProjectPayload): Promise<Project> => {
    const res = await apiClient.post<any>('/projects', payload);
    const p = res.data;
    return {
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
      manager: 'Marcus Vance',
      activeWorkforce: p.active_workforce || 0,
      delayedTasksCount: 0,
    };
  },

  updateProject: async (id: string, payload: Partial<CreateProjectPayload>): Promise<Project> => {
    const res = await apiClient.put<any>(`/projects/${id}`, payload);
    const p = res.data;
    return {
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
      manager: 'Marcus Vance',
      activeWorkforce: p.active_workforce || 0,
      delayedTasksCount: 0,
    };
  },

  deleteProject: async (id: string): Promise<void> => {
    await apiClient.delete(`/projects/${id}`);
  },
};
