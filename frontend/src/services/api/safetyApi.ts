import { apiClient } from './client';
import { SafetyIncident } from '../../types';

export interface CreateSafetyReportPayload {
  project_id: string;
  title: string;
  description?: string;
  severity: string;
  status: string;
  inspection_date: string;
}

export const safetyApi = {
  getSafetyReports: async (projectId?: string): Promise<SafetyIncident[]> => {
    const params = projectId ? { project_id: projectId } : {};
    const res = await apiClient.get<any[]>('/safety', { params });
    return res.data.map((s) => ({
      id: s.id,
      projectId: s.project_id,
      projectName: 'Apex Tower Phase II',
      date: s.inspection_date,
      severity: s.severity,
      title: s.title,
      status: s.status,
      inspector: 'Safety Inspector Marcus',
    }));
  },

  createSafetyReport: async (payload: CreateSafetyReportPayload): Promise<SafetyIncident> => {
    const res = await apiClient.post<any>('/safety', payload);
    const s = res.data;
    return {
      id: s.id,
      projectId: s.project_id,
      projectName: 'Apex Tower Phase II',
      date: s.inspection_date,
      severity: s.severity,
      title: s.title,
      status: s.status,
      inspector: 'Safety Inspector Marcus',
    };
  },

  updateSafetyReport: async (id: string, payload: Partial<CreateSafetyReportPayload>): Promise<SafetyIncident> => {
    const res = await apiClient.put<any>(`/safety/${id}`, payload);
    const s = res.data;
    return {
      id: s.id,
      projectId: s.project_id,
      projectName: 'Apex Tower Phase II',
      date: s.inspection_date,
      severity: s.severity,
      title: s.title,
      status: s.status,
      inspector: 'Safety Inspector Marcus',
    };
  },

  deleteSafetyReport: async (id: string): Promise<void> => {
    await apiClient.delete(`/safety/${id}`);
  },
};
