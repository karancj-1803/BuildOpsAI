import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { StatusChip } from '../components/ui/StatusChip';
import { Modal } from '../components/ui/Modal';
import { useTasks } from '../hooks/useTasks';
import { useProjectContext } from '../contexts/ProjectContext';
import { TaskPriority, TaskStatus } from '../types';
import { Plus, Search, CheckSquare, Calendar, User, Loader2, Eye, Trash2, CheckCircle } from 'lucide-react';

export const Tasks: React.FC = () => {
  const { selectedProjectId, projects } = useProjectContext();
  const { tasks, isLoading, createTask, updateTask, deleteTask } = useTasks(selectedProjectId || undefined, projects);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [showCompletedProjects, setShowCompletedProjects] = useState(false);

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetProjectId, setTargetProjectId] = useState<string>(selectedProjectId || (projects[0]?.id || ''));
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [category, setCategory] = useState('Structural');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Identify completed project names
  const completedProjectNames = new Set(
    projects
      .filter((p) => p.status === 'Completed' || (p.status as any) === 'COMPLETED')
      .map((p) => p.name.toLowerCase())
  );

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assignee.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || t.priority === priorityFilter;

    // Filter tasks from completed projects unless showCompletedProjects is enabled
    const isFromCompletedProject = completedProjectNames.has(t.projectName.toLowerCase());
    const matchesProjectFilter = showCompletedProjects || !isFromCompletedProject;

    return matchesSearch && matchesStatus && matchesPriority && matchesProjectFilter;
  });

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      const projId = targetProjectId || selectedProjectId || (projects[0]?.id || 'e797988b-d49c-4045-ae50-6f6e08dd46f1');
      await createTask({
        project_id: projId,
        title,
        due_date: dueDate || '2026-08-15',
        priority,
        status: 'To Do' as TaskStatus,
        category,
      });
      setIsModalOpen(false);
      setTitle('');
      setDueDate('');
    } catch (err: any) {
      alert(err.message || 'Failed to create task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleComplete = async (taskId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'Completed' ? 'In Progress' : 'Completed';
      await updateTask({ id: taskId, payload: { status: newStatus as TaskStatus } });
    } catch (err: any) {
      alert(err.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
      } catch (err: any) {
        alert(err.message || 'Failed to delete task');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-brand" /> Site Task Schedule
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track critical path construction tasks, inspections, and subcontractor deliverables.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setTargetProjectId(selectedProjectId || (projects[0]?.id || ''));
            setIsModalOpen(true);
          }}
        >
          Create Task
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-subtle items-center">
        <Input
          placeholder="Filter by title, project, or assignee..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: 'ALL', label: 'All Task Statuses' },
            { value: 'To Do', label: 'To Do' },
            { value: 'In Progress', label: 'In Progress' },
            { value: 'In Review', label: 'In Review' },
            { value: 'Completed', label: 'Completed' },
          ]}
        />
        <Select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          options={[
            { value: 'ALL', label: 'All Priorities' },
            { value: 'Critical', label: 'Critical' },
            { value: 'High', label: 'High' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Low', label: 'Low' },
          ]}
        />
        <Button
          variant={showCompletedProjects ? 'secondary' : 'outline'}
          size="sm"
          className="text-xs h-9 justify-center"
          leftIcon={<Eye className="w-3.5 h-3.5" />}
          onClick={() => setShowCompletedProjects(!showCompletedProjects)}
        >
          {showCompletedProjects ? 'Hide Completed Projects' : 'Show Completed Projects'}
        </Button>
      </div>

      {/* Task Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-6 h-6 text-brand animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task Title & Work Area</TableHead>
                  <TableHead>Project Site</TableHead>
                  <TableHead>Assigned Subcontractor</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-semibold text-slate-900 dark:text-slate-100">
                      <div>
                        {t.title}
                        <span className="block text-[10px] font-normal text-slate-400 mt-0.5">{t.category} Category</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 dark:text-slate-300">{t.projectName}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        {t.assignee}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-slate-800 dark:text-slate-200">
                      <div className="flex items-center gap-1 text-xs">
                        <Calendar className="w-3.5 h-3.5 text-brand" />
                        {t.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusChip status={t.priority} type="priority" />
                    </TableCell>
                    <TableCell>
                      <StatusChip status={t.status} type="task" />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleToggleComplete(t.id, t.status)}
                          className={`p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                            t.status === 'Completed' ? 'text-emerald-500' : 'text-slate-400'
                          }`}
                          title={t.status === 'Completed' ? 'Mark as In Progress' : 'Mark Complete'}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTask(t.id)}
                          className="p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                          title="Delete Task"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Worksite Task"
        description="Assign a critical path task to site crews or subcontractors."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTask} isLoading={isSubmitting}>
              Create Task
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <Input
            label="Task Description / Name"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Inspect foundation rebar spacing"
          />

          <Select
            label="Target Capital Project"
            value={targetProjectId}
            onChange={(e) => setTargetProjectId(e.target.value)}
            options={projects.map((p) => ({ value: p.id, label: p.name }))}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Target Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
            <Select
              label="Priority Level"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              options={[
                { value: 'Critical', label: 'Critical' },
                { value: 'High', label: 'High' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Low', label: 'Low' },
              ]}
            />
          </div>

          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'Structural', label: 'Structural' },
              { value: 'MEP', label: 'MEP Services' },
              { value: 'Foundation', label: 'Foundation' },
              { value: 'Facade', label: 'Facade' },
              { value: 'Electrical', label: 'Electrical' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};
