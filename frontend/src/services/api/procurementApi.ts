import { apiClient } from './client';

export interface CreateProcurementPayload {
  project_id: string;
  po_number: string;
  vendor: string;
  item: string;
  cost: number;
  delivery_date: string;
  status: string;
}

export const procurementApi = {
  getProcurementItems: async (projectId?: string) => {
    const params = projectId ? { project_id: projectId } : {};
    const res = await apiClient.get<any[]>('/procurement', { params });
    return res.data;
  },

  createProcurementItem: async (payload: CreateProcurementPayload) => {
    const res = await apiClient.post('/procurement', payload);
    return res.data;
  },

  updateProcurementItem: async (id: string, payload: Partial<CreateProcurementPayload>) => {
    const res = await apiClient.put(`/procurement/${id}`, payload);
    return res.data;
  },

  deleteProcurementItem: async (id: string) => {
    await apiClient.delete(`/procurement/${id}`);
  },
};
