import { apiClient } from './client';
import { BudgetItem } from '../../types';

export interface CreateBudgetItemPayload {
  project_id: string;
  category: string;
  allocated: number;
  spent: number;
  committed: number;
}

export const budgetApi = {
  getBudgetItems: async (projectId?: string): Promise<BudgetItem[]> => {
    const params = projectId ? { project_id: projectId } : {};
    const res = await apiClient.get<any[]>('/budget', { params });
    return res.data.map((b) => ({
      id: b.id,
      projectId: b.project_id,
      category: b.category,
      allocated: Number(b.allocated),
      spent: Number(b.spent),
      committed: Number(b.committed),
      variance: Number(b.allocated) - (Number(b.spent) + Number(b.committed)),
    }));
  },

  createBudgetItem: async (payload: CreateBudgetItemPayload): Promise<BudgetItem> => {
    const res = await apiClient.post<any>('/budget', payload);
    const b = res.data;
    return {
      id: b.id,
      projectId: b.project_id,
      category: b.category,
      allocated: Number(b.allocated),
      spent: Number(b.spent),
      committed: Number(b.committed),
      variance: Number(b.allocated) - (Number(b.spent) + Number(b.committed)),
    };
  },

  updateBudgetItem: async (id: string, payload: Partial<CreateBudgetItemPayload>): Promise<BudgetItem> => {
    const res = await apiClient.put<any>(`/budget/${id}`, payload);
    const b = res.data;
    return {
      id: b.id,
      projectId: b.project_id,
      category: b.category,
      allocated: Number(b.allocated),
      spent: Number(b.spent),
      committed: Number(b.committed),
      variance: Number(b.allocated) - (Number(b.spent) + Number(b.committed)),
    };
  },

  deleteBudgetItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/budget/${id}`);
  },
};
