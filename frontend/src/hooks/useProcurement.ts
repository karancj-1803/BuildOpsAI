import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { procurementApi, CreateProcurementPayload } from '../services/api/procurementApi';

const initialProcurement = [
  { id: 'PO-9081', vendor: 'Midwestern Structural Steel Corp', item: 'Grade 60 Steel Rebar (120 Tons)', cost: 184000, status: 'In Transit', deliveryDate: '2026-08-02' },
  { id: 'PO-9082', vendor: 'Apex Ready-Mix Concrete Inc', item: '5000 PSI High-Strength Concrete', cost: 95000, status: 'Delivered', deliveryDate: '2026-07-25' },
];

export const useProcurement = (projectId?: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['procurement', projectId],
    queryFn: async () => {
      try {
        const data = await procurementApi.getProcurementItems(projectId);
        return data;
      } catch {
        return initialProcurement;
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateProcurementPayload) => procurementApi.createProcurementItem(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['procurement'] });
    },
  });

  return {
    procurementItems: query.data ?? initialProcurement,
    isLoading: query.isLoading,
    isError: query.isError,
    createProcurementItem: createMutation.mutateAsync,
  };
};
