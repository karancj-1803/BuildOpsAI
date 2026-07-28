import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { StatusChip } from '../components/ui/StatusChip';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { initialProjects, getProjectsApi, createProjectApi } from '../services/projectService';
import { Project, HealthStatus } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import {
  Plus,
  Search,
  FolderKanban,
  MapPin,
  Calendar,
  Users,
  AlertTriangle
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCode, setNewProjectCode] = useState('');
  const [newProjectLocation, setNewProjectLocation] = useState('');
  const [newProjectBudget, setNewProjectBudget] = useState('');
  const [newProjectManager, setNewProjectManager] = useState('');

  useEffect(() => {
    async function loadProjects() {
      const apiProjects = await getProjectsApi();
      if (apiProjects && apiProjects.length > 0) {
        setProjectsList(apiProjects);
      }
    }
    loadProjects();
  }, []);

  const filteredProjects = projectsList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const newProjData: Partial<Project> = {
      name: newProjectName,
      code: newProjectCode || `PRJ-2026-0${projectsList.length + 1}`,
      location: newProjectLocation || 'New York, NY',
      startDate: new Date().toISOString().split('T')[0],
      targetEndDate: '2027-12-31',
      budget: parseFloat(newProjectBudget) || 10000000,
      spent: 0,
      progress: 0,
      status: 'On Track' as HealthStatus,
      manager: newProjectManager || 'Marcus Vance',
      activeWorkforce: 25,
      delayedTasksCount: 0,
    };

    const createdProj = await createProjectApi(newProjData);
    setProjectsList([createdProj, ...projectsList]);
    setIsModalOpen(false);

    // Reset Form
    setNewProjectName('');
    setNewProjectCode('');
    setNewProjectLocation('');
    setNewProjectBudget('');
    setNewProjectManager('');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Capital Projects Directory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage job sites, budgets, schedule performance, and active site crews.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsModalOpen(true)}
        >
          New Project
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-subtle">
        <div className="w-full sm:flex-1">
          <Input
            placeholder="Search by project name, job site code, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={[
              { value: 'ALL', label: 'All Health Statuses' },
              { value: 'On Track', label: 'On Track' },
              { value: 'At Risk', label: 'At Risk' },
              { value: 'Delayed', label: 'Delayed' },
              { value: 'Completed', label: 'Completed' },
            ]}
          />
        </div>
      </div>

      {/* Project Cards Grid / Empty State */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="w-8 h-8" />}
          title="No Projects Found"
          description="No capital projects match your search query or status filter. Try clearing filters or create a new project."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('ALL');
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <Card key={p.id} hoverable className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-brand bg-brand/10 dark:bg-brand/20 px-2 py-0.5 rounded uppercase tracking-wider">
                    {p.code}
                  </span>
                  <StatusChip status={p.status} type="health" />
                </div>
                <CardTitle className="mt-2 text-base">{p.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" /> {p.location}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span>Progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        p.status === 'Delayed' ? 'bg-red-500' : p.status === 'At Risk' ? 'bg-amber-500' : 'bg-brand'
                      }`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                {/* Financials & Site Specs Grid */}
                <div className="grid grid-cols-2 gap-2 p-3 rounded-md bg-slate-50 dark:bg-slate-800/40 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Total Budget</span>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{formatCurrency(p.budget)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Spent to Date</span>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{formatCurrency(p.spent)}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Users className="w-3 h-3 text-slate-400" /> Workforce
                    </span>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{p.activeWorkforce} Personnel</p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" /> Target End
                    </span>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{formatDate(p.targetEndDate)}</p>
                  </div>
                </div>

                {p.delayedTasksCount > 0 && (
                  <div className="flex items-center gap-2 text-[11px] text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 p-2 rounded border border-amber-200 dark:border-amber-900">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{p.delayedTasksCount} critical path tasks delayed</span>
                  </div>
                )}
              </CardContent>

              <CardFooter>
                <span className="text-xs text-slate-500">Manager: <strong className="text-slate-700 dark:text-slate-300">{p.manager}</strong></span>
                <Button variant="outline" size="sm">Manage Site</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Initialize Capital Project"
        description="Register a new job site into BuildOps AI construction intelligence tracking."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateProject}>
              Create Project
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            label="Project Title"
            required
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            placeholder="e.g. Grand Horizon Convention Center"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Job Site Code"
              value={newProjectCode}
              onChange={(e) => setNewProjectCode(e.target.value)}
              placeholder="PRJ-2026-006"
            />
            <Input
              label="City & State"
              value={newProjectLocation}
              onChange={(e) => setNewProjectLocation(e.target.value)}
              placeholder="e.g. Denver, CO"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Approved Budget ($ USD)"
              type="number"
              value={newProjectBudget}
              onChange={(e) => setNewProjectBudget(e.target.value)}
              placeholder="25000000"
            />
            <Input
              label="Project Director / Manager"
              value={newProjectManager}
              onChange={(e) => setNewProjectManager(e.target.value)}
              placeholder="e.g. Marcus Vance"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
