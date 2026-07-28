import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { StatusChip } from '../components/ui/StatusChip';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Badge } from '../components/ui/Badge';
import { useProjects } from '../hooks/useProjects';
import { useProjectContext } from '../contexts/ProjectContext';
import { Project, HealthStatus } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import {
  Plus,
  Search,
  FolderKanban,
  MapPin,
  Calendar,
  Users,
  AlertTriangle,
  Loader2,
  CheckSquare,
  DollarSign,
  FileText,
  ShieldCheck,
  Clock,
  PieChart as PieIcon
} from 'lucide-react';
import {
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const TASK_STATUS_PIE = [
  { name: 'Completed', value: 48, color: '#10B981' },
  { name: 'In Progress', value: 36, color: '#C96A1B' },
  { name: 'To Do', value: 16, color: '#64748B' },
];

const MILESTONES = [
  { id: 1, phase: 'Site Excavation & Piling', target: 'Oct 2025', status: 'Completed', progress: 100 },
  { id: 2, phase: 'Foundation Concrete Pour', target: 'Jan 2026', status: 'Completed', progress: 100 },
  { id: 3, phase: 'Structural Steel Superstructure', target: 'Aug 2026', status: 'In Progress', progress: 65 },
  { id: 4, phase: 'MEP Enclosure & Curtain Wall', target: 'Nov 2026', status: 'Upcoming', progress: 10 },
  { id: 5, phase: 'Final Interior & Handover', target: 'Mar 2027', status: 'Upcoming', progress: 0 },
];

export const Projects: React.FC = () => {
  const navigate = useNavigate();
  const { setSelectedProjectName } = useProjectContext();
  const { projects, isLoading, createProject } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectCode, setNewProjectCode] = useState('');
  const [newProjectLocation, setNewProjectLocation] = useState('');
  const [newProjectBudget, setNewProjectBudget] = useState('');
  const [newProjectManager, setNewProjectManager] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Site Management Modal State
  const [selectedSiteProject, setSelectedSiteProject] = useState<Project | null>(null);

  const getComputedStatus = (p: Project): HealthStatus => {
    if (p.progress >= 100) return 'Completed';
    if (p.status) return p.status;
    if (p.delayedTasksCount && p.delayedTasksCount > 2) return 'Delayed';
    if (p.delayedTasksCount && p.delayedTasksCount > 0) return 'At Risk';
    return 'On Track';
  };

  const filteredProjects = projects.map((p) => ({
    ...p,
    status: getComputedStatus(p),
  })).filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0);
  const totalSpent = projects.reduce((acc, p) => acc + p.spent, 0);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim() || !newProjectCode.trim()) return;

    setIsSubmitting(true);
    try {
      await createProject({
        name: newProjectName,
        code: newProjectCode,
        location: newProjectLocation || 'Austin, TX',
        budget: parseFloat(newProjectBudget) || 10000000,
        start_date: new Date().toISOString().split('T')[0],
        target_end_date: '2027-12-31',
        status: 'On Track' as HealthStatus,
        active_workforce: 25,
      });

      setIsModalOpen(false);
      setNewProjectName('');
      setNewProjectCode('');
      setNewProjectLocation('');
      setNewProjectBudget('');
      setNewProjectManager('');
    } catch (err: any) {
      alert(err.message || 'Failed to create project');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManageSite = (p: Project) => {
    setSelectedProjectName(p.name);
    setSelectedSiteProject(p);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-brand" /> Job Sites & Capital Projects
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Active construction sites, operational health, and milestone schedule performance.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsModalOpen(true)}
        >
          Create Project
        </Button>
      </div>

      {/* Executive Summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-lg">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Portfolio Budget Summary</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(totalBudget)}</h3>
              <span className="text-[10px] text-slate-400 block">Spent: {formatCurrency(totalSpent)}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Portfolio Safety Rating</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">98.4 / 100</h3>
              <span className="text-[10px] text-emerald-600 block">Zero Critical EHS Violations</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-lg">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Active Worksite Workforce</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">627 On-Site Crews</h3>
              <span className="text-[10px] text-slate-400 block">Across 5 Jobsite Locations</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics & Milestone Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Completion Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-brand" /> Portfolio Work Task Completion Status
            </CardTitle>
            <CardDescription>Aggregate completion status across active job sites</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={TASK_STATUS_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {TASK_STATUS_PIE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Tasks']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Milestone Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" /> Capital Milestone Schedule Timeline
            </CardTitle>
            <CardDescription>Phase gate delivery milestones for Apex Tower & Portfolio</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {MILESTONES.map((m) => (
              <div key={m.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{m.phase}</span>
                  <Badge variant={m.status === 'Completed' ? 'success' : m.status === 'In Progress' ? 'warning' : 'info'}>
                    {m.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500">
                  <span>Target Date: {m.target}</span>
                  <span className="font-medium">{m.progress}% Completed</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-subtle">
        <div className="flex-1 w-full">
          <Input
            placeholder="Search project title, job site code, or city..."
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

      {/* Project Cards Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-8 h-8 text-brand animate-spin" />
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="w-8 h-8 text-brand" />}
          title="No projects found"
          description="There are no active construction projects matching your search criteria."
          action={<Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>Create Project</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <Card key={p.id} hoverable className="flex flex-col justify-between border-slate-200 dark:border-slate-800">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-brand bg-brand/10 dark:bg-brand/20 px-2 py-0.5 rounded uppercase tracking-wider">
                      {p.code}
                    </span>
                    <CardTitle className="mt-1.5 text-base text-slate-900 dark:text-white leading-tight">
                      {p.name}
                    </CardTitle>
                  </div>
                  <StatusChip status={p.status} type="health" />
                </div>
                <CardDescription className="flex items-center gap-1.5 mt-1 text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {p.location}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <span>Schedule Progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        p.status === 'Delayed'
                          ? 'bg-red-500'
                          : p.status === 'At Risk'
                          ? 'bg-amber-500'
                          : p.status === 'Completed'
                          ? 'bg-blue-500'
                          : 'bg-brand'
                      }`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                {/* Key Metrics */}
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
                <Button variant="outline" size="sm" onClick={() => handleManageSite(p)}>
                  Manage Site
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Site Operational Control Modal */}
      {selectedSiteProject && (
        <Modal
          isOpen={!!selectedSiteProject}
          onClose={() => setSelectedSiteProject(null)}
          title={`Site Operations Control: ${selectedSiteProject.name}`}
          description={`Location: ${selectedSiteProject.location} | Manager: ${selectedSiteProject.manager}`}
          footer={
            <Button variant="primary" onClick={() => setSelectedSiteProject(null)}>
              Done
            </Button>
          }
        >
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-500">Project Health</span>
                <StatusChip status={selectedSiteProject.status} type="health" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px]">Workforce</span>
                  <p className="font-bold text-slate-900 dark:text-white">{selectedSiteProject.activeWorkforce} Active</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">Progress</span>
                  <p className="font-bold text-slate-900 dark:text-white">{selectedSiteProject.progress}%</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">Budget</span>
                  <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(selectedSiteProject.budget)}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px]">Spent</span>
                  <p className="font-bold text-slate-900 dark:text-white">{formatCurrency(selectedSiteProject.spent)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Quick Site Actions</span>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="justify-start"
                  leftIcon={<CheckSquare className="w-4 h-4 text-brand" />}
                  onClick={() => {
                    setSelectedSiteProject(null);
                    navigate('/tasks');
                  }}
                >
                  View Tasks
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="justify-start"
                  leftIcon={<DollarSign className="w-4 h-4 text-brand" />}
                  onClick={() => {
                    setSelectedSiteProject(null);
                    navigate('/budget');
                  }}
                >
                  View Budget
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="justify-start"
                  leftIcon={<FileText className="w-4 h-4 text-brand" />}
                  onClick={() => {
                    setSelectedSiteProject(null);
                    navigate('/documents');
                  }}
                >
                  View Documents
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="justify-start"
                  leftIcon={<ShieldCheck className="w-4 h-4 text-brand" />}
                  onClick={() => {
                    setSelectedSiteProject(null);
                    navigate('/safety');
                  }}
                >
                  Safety Incident Log
                </Button>
              </div>
            </div>
          </div>
        </Modal>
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
            <Button variant="primary" onClick={handleCreateProject} isLoading={isSubmitting}>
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
            placeholder="e.g. Harbor Gateway Medical Center"
          />
          <Input
            label="Project Code"
            required
            value={newProjectCode}
            onChange={(e) => setNewProjectCode(e.target.value)}
            placeholder="PRJ-2026-005"
          />
          <Input
            label="Site Location"
            value={newProjectLocation}
            onChange={(e) => setNewProjectLocation(e.target.value)}
            placeholder="e.g. Chicago, IL"
          />
          <Input
            label="Project Manager Name"
            value={newProjectManager}
            onChange={(e) => setNewProjectManager(e.target.value)}
            placeholder="e.g. Sarah Jenkins"
          />
          <Input
            label="Total Allocated Budget ($)"
            type="number"
            value={newProjectBudget}
            onChange={(e) => setNewProjectBudget(e.target.value)}
            placeholder="50000000"
          />
        </form>
      </Modal>
    </div>
  );
};
