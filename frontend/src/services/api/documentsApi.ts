import { apiClient } from './client';
import { DocumentItem } from '../../types';

export const documentsApi = {
  getDocuments: async (projectId?: string): Promise<DocumentItem[]> => {
    const params = projectId ? { project_id: projectId } : {};
    const res = await apiClient.get<any[]>('/documents', { params });
    return res.data.map((d) => ({
      id: d.id,
      projectId: d.project_id,
      title: d.title,
      category: d.category,
      size: d.file_size || '1.2 MB',
      updatedAt: d.updated_at ? d.updated_at.split('T')[0] : '2026-07-28',
      author: d.author_name || 'Marcus Vance',
      version: d.version || 'v1.0',
    }));
  },

  uploadDocument: async (formData: FormData): Promise<DocumentItem> => {
    const res = await apiClient.post<any>('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    const d = res.data;
    return {
      id: d.id,
      projectId: d.project_id,
      title: d.title,
      category: d.category,
      size: d.file_size || '1.2 MB',
      updatedAt: d.updated_at ? d.updated_at.split('T')[0] : '2026-07-28',
      author: d.author_name || 'Marcus Vance',
      version: d.version || 'v1.0',
    };
  },
};
