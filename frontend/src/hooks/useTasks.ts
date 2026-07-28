import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi, CreateTaskPayload } from '../services/api/tasksApi';
import { initialTasks } from '../services/projectService';
import { Project } from '../types';

export const useTasks = (projectId?: string, projects?: Project[]) => {
  const queryClient = useQueryClient();

  const projectsMap: Record<string, string> = {};
  if (projects) {
    projects.forEach((p) => {
      projectsMap[p.id] = p.name;
    });
  }

  const query = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: async () => {
      try {
        const data = await tasksApi.getTasks(projectId, projectsMap);
        return data;
      } catch {
        return initialTasks;
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateTaskPayload) => tasksApi.createTask(payload, projectsMap),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<CreateTaskPayload> }) =>
      tasksApi.updateTask(id, payload, projectsMap),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => tasksApi.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    tasks: query.data ?? initialTasks,
    isLoading: query.isLoading,
    isError: query.isError,
    createTask: createMutation.mutateAsync,
    updateTask: updateMutation.mutateAsync,
    deleteTask: deleteMutation.mutateAsync,
  };
};
