import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { StatusChip } from '../components/ui/StatusChip';
import { initialProjects, initialTasks, initialDocuments } from '../services/projectService';
import { formatCurrency } from '../utils/formatters';
import {
  FolderKanban,
  AlertCircle,
  TrendingUp,
  ShieldCheck,
  Calendar,
  FileText,
  Plus,
  ArrowUpRight,
  Clock
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const progressChartData = [
  { month: 'Jan', ApexTower: 20, TransitHub: 35, SolarPlant: 10 },
  { month: 'Feb', ApexTower: 28, TransitHub: 45, SolarPlant: 18 },
  { month: 'Mar', ApexTower: 35, TransitHub: 52, SolarPlant: 25 },
  { month: 'Apr', ApexTower: 44, TransitHub: 60, SolarPlant: 30 },
  { month: 'May', ApexTower: 53, TransitHub: 68, SolarPlant: 36 },
  { month: 'Jun', ApexTower: 63, TransitHub: 75, SolarPlant: 41 },
];

const budgetComparisonData = [
  { category: 'Foundation', allocated: 8.5, spent: 8.4 },
  { category: 'Structural', allocated: 18.0, spent: 12.2 },
  { category: 'MEP Services', allocated: 10.5, spent: 4.8 },
  { category: 'Facade', allocated: 5.0, spent: 2.1 },
  { category: 'Fit-out', allocated: 3.0, spent: 0.9 },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Today's Summary Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm dark:shadow-md">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand/10 dark:bg-brand/20 text-brand dark:text-orange-400 border border-brand/20 dark:border-brand/30">
              Executive Briefing
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">Tuesday, July 28, 2026</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back, Marcus Vance
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
            You have <span className="text-brand dark:text-amber-400 font-semibold">2 active alerts</span> across 5 active job sites. Site safety rating is maintain at 98.4% ISO compliant.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
            onClick={() => navigate('/projects')}
          >
            View Projects
          </Button>
          <Button
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => navigate('/projects')}
          >
            Create Project
          </Button>
        </div>
      </div>

      {/* Top Project Health Summary & Overview */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Portfolio Health & Operational Status</CardTitle>
            <CardDescription>Real-time status across active project sites</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/projects')} rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}>
            Full Report
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {initialProjects.slice(0, 4).map((p) => (
              <div key={p.id} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex flex-col justify-between space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate max-w-[140px]">{p.name}</h4>
                    <p className="text-[10px] text-slate-500">{p.location}</p>
                  </div>
                  <StatusChip status={p.status} type="health" />
                </div>
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
                    <span>Progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        p.status === 'Delayed' ? 'bg-red-500' : p.status === 'At Risk' ? 'bg-amber-500' : 'bg-brand'
                      }`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Four KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Active Projects</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">5</h3>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> 2 onboarding Q3
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-brand/10 dark:bg-brand/20 text-brand flex items-center justify-center">
              <FolderKanban className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* KPI 2 */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Delayed Tasks</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">15</h3>
              <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-1 font-medium">
                Requires supervisor sign-off
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-500 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* KPI 3 */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Budget Utilization</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">68.4%</h3>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">
                {formatCurrency(159800000)} / {formatCurrency(234500000)}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* KPI 4 */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Safety Score</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">98.4<span className="text-xs font-normal text-slate-400">/100</span></h3>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
                Zero critical incidents
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Area Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Project Milestone Progress</CardTitle>
            <CardDescription>Monthly completion trajectory % across major sites</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="apexColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C96A1B" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#C96A1B" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="transitColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Area type="monotone" dataKey="ApexTower" name="Apex Tower" stroke="#C96A1B" strokeWidth={2} fillOpacity={1} fill="url(#apexColor)" />
                  <Area type="monotone" dataKey="TransitHub" name="Transit Hub" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#transitColor)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Budget vs Actual Spend Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Budget vs Actual Spend ($ Millions)</CardTitle>
            <CardDescription>Capital allocation vs actual expenditure for Apex Tower</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={budgetComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Bar dataKey="allocated" name="Allocated ($M)" fill="#475569" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="spent" name="Spent ($M)" fill="#C96A1B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section: Activity, Deadlines, Recent Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity Timeline */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-brand" /> Site Activity Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              <div className="relative pl-7">
                <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-brand ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Concrete Core Pour Completed</p>
                <p className="text-[11px] text-slate-500">Apex Tower Level 22 • 42 mins ago</p>
              </div>

              <div className="relative pl-7">
                <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">OSHA Safety Audit Passed</p>
                <p className="text-[11px] text-slate-500">Phoenix Solar Plant • 2 hours ago</p>
              </div>

              <div className="relative pl-7">
                <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-900" />
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Subcontractor Change Order</p>
                <p className="text-[11px] text-slate-500">Transit Hub • 4 hours ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-brand" /> Upcoming Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {initialTasks.slice(0, 3).map((t) => (
                <div key={t.id} className="p-3 rounded-md bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{t.title}</h5>
                    <p className="text-[10px] text-slate-500">{t.projectName}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-brand">{t.dueDate}</span>
                    <p className="text-[9px] text-slate-400">{t.priority} Priority</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Documents */}
        <Card className="lg:col-span-1">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-brand" /> Site Documents
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/documents')} className="text-xs">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {initialDocuments.slice(0, 3).map((doc) => (
                <div key={doc.id} className="p-2.5 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/50 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-brand shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{doc.title}</p>
                      <p className="text-[10px] text-slate-400">{doc.category} • {doc.size}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">{doc.version}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
