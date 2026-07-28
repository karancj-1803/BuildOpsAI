import { apiClient } from './client';
import { TaskItem } from '../../types';

export interface CreateTaskPayload {
  project_id: string;
  title: string;
  description?: string;
  due_date: string;
  priority: string;
  status: string;
  category: string;
  assignee_id?: string;
}

export const tasksApi = {
  getTasks: async (projectId?: string, projectsMap?: Record<string, string>): Promise<TaskItem[]> => {
    const params = projectId ? { project_id: projectId } : {};
    const res = await apiClient.get<any[]>('/tasks', { params });
    return res.data.map((t) => ({
      id: t.id,
      projectId: t.project_id,
      projectName: t.project?.name || (projectsMap && projectsMap[t.project_id]) || 'Capital Project Site',
      title: t.title,
      assignee: t.assignee?.full_name || 'Site Crew',
      dueDate: t.due_date,
      priority: t.priority,
      status: t.status,
      category: t.category,
    }));
  },

  createTask: async (payload: CreateTaskPayload, projectsMap?: Record<string, string>): Promise<TaskItem> => {
    const res = await apiClient.post<any>('/tasks', payload);
    const t = res.data;
    return {
      id: t.id,
      projectId: t.project_id,
      projectName: t.project?.name || (projectsMap && projectsMap[t.project_id]) || 'Capital Project Site',
      title: t.title,
      assignee: t.assignee?.full_name || 'Site Crew',
      dueDate: t.due_date,
      priority: t.priority,
      status: t.status,
      category: t.category,
    };
  },

  updateTask: async (id: string, payload: Partial<CreateTaskPayload>, projectsMap?: Record<string, string>): Promise<TaskItem> => {
    const res = await apiClient.put<any>(`/tasks/${id}`, payload);
    const t = res.data;
    return {
      id: t.id,
      projectId: t.project_id,
      projectName: t.project?.name || (projectsMap && projectsMap[t.project_id]) || 'Capital Project Site',
      title: t.title,
      assignee: t.assignee?.full_name || 'Site Crew',
      dueDate: t.due_date,
      priority: t.priority,
      status: t.status,
      category: t.category,
    };
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
