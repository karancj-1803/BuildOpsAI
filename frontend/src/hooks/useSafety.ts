import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { safetyApi, CreateSafetyReportPayload } from '../services/api/safetyApi';
import { initialSafetyIncidents } from '../services/projectService';

export const useSafety = (projectId?: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['safety', projectId],
    queryFn: async () => {
      try {
        const data = await safetyApi.getSafetyReports(projectId);
        return data;
      } catch {
        return initialSafetyIncidents;
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateSafetyReportPayload) => safetyApi.createSafetyReport(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['safety'] });
    },
  });

  return {
    safetyReports: query.data ?? initialSafetyIncidents,
    isLoading: query.isLoading,
    isError: query.isError,
    createSafetyReport: createMutation.mutateAsync,
  };
};
