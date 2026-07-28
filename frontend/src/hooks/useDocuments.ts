import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { documentsApi } from '../services/api/documentsApi';
import { initialDocuments } from '../services/projectService';

export const useDocuments = (projectId?: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['documents', projectId],
    queryFn: async () => {
      try {
        const data = await documentsApi.getDocuments(projectId);
        return data;
      } catch {
        return initialDocuments;
      }
    },
  });

  const uploadMutation = useMutation({
    mutationFn: (formData: FormData) => documentsApi.uploadDocument(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });

  return {
    documents: query.data ?? initialDocuments,
    isLoading: query.isLoading,
    isError: query.isError,
    uploadDocument: uploadMutation.mutateAsync,
    isUploading: uploadMutation.isPending,
  };
};
