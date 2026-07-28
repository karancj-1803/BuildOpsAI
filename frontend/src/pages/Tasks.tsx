import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { StatusChip } from '../components/ui/StatusChip';
import { Modal } from '../components/ui/Modal';
import { initialTasks } from '../services/projectService';
import { TaskItem, TaskPriority, TaskStatus } from '../types';
import { Plus, Search, CheckSquare, Calendar, User } from 'lucide-react';

export const Tasks: React.FC = () => {
  const [taskList, setTaskList] = useState<TaskItem[]>(initialTasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');

  // Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [projectName, setProjectName] = useState('Apex Tower Phase II');
  const [assignee, setAssignee] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('High');
  const [category, setCategory] = useState('Structural');

  const filteredTasks = taskList.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assignee.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      projectId: 'proj-01',
      projectName,
      title,
      assignee: assignee || 'Field Ops Crew A',
      dueDate: dueDate || '2026-08-15',
      priority,
      status: 'To Do' as TaskStatus,
      category,
    };

    setTaskList([newTask, ...taskList]);
    setIsModalOpen(false);
    setTitle('');
    setAssignee('');
    setDueDate('');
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
          onClick={() => setIsModalOpen(true)}
        >
          Create Task
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-subtle">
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
      </div>

      {/* Task Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task Title & Work Area</TableHead>
                <TableHead>Project Site</TableHead>
                <TableHead>Assigned Subcontractor</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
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
            <Button variant="primary" onClick={handleCreateTask}>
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
            label="Project Site"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            options={[
              { value: 'Apex Tower Phase II', label: 'Apex Tower Phase II' },
              { value: 'Metropolitan Transit Hub', label: 'Metropolitan Transit Hub' },
              { value: 'Green Energy Solar Plant', label: 'Green Energy Solar Plant' },
              { value: 'Harbor Gateway Medical Center', label: 'Harbor Gateway Medical Center' },
            ]}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Assigned Crew / Lead"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              placeholder="e.g. Structural Crew B"
            />
            <Input
              label="Target Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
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
          </div>
        </form>
      </Modal>
    </div>
  );
};
