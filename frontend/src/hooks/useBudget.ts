import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { budgetApi, CreateBudgetItemPayload } from '../services/api/budgetApi';
import { initialBudget } from '../services/projectService';

export const useBudget = (projectId?: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['budget', projectId],
    queryFn: async () => {
      try {
        const data = await budgetApi.getBudgetItems(projectId);
        return data;
      } catch {
        return initialBudget;
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateBudgetItemPayload) => budgetApi.createBudgetItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budget'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<CreateBudgetItemPayload> }) =>
      budgetApi.updateBudgetItem(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budget'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => budgetApi.deleteBudgetItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budget'] });
    },
  });

  return {
    budgetItems: query.data ?? initialBudget,
    isLoading: query.isLoading,
    isError: query.isError,
    createBudgetItem: createMutation.mutateAsync,
    updateBudgetItem: updateMutation.mutateAsync,
    deleteBudgetItem: deleteMutation.mutateAsync,
  };
};
