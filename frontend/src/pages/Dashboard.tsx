import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useProjectContext } from '../contexts/ProjectContext';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  CheckSquare,
  DollarSign,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  Activity,
  Calendar,
  Sun,
  Sparkles,
  Zap,
  Bell,
  Clock
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const PERFORMANCE_SERIES = [
  { month: 'Jan', planned: 10, actual: 12 },
  { month: 'Feb', planned: 25, actual: 24 },
  { month: 'Mar', planned: 40, actual: 42 },
  { month: 'Apr', planned: 55, actual: 58 },
  { month: 'May', planned: 70, actual: 67 },
  { month: 'Jun', planned: 85, actual: 82 },
  { month: 'Jul', planned: 100, actual: 94 },
];

const UPCOMING_DEADLINES = [
  { id: 1, task: 'Pour Concrete Core - Floors 22-25', project: 'Apex Tower Phase II', due: 'Aug 05, 2026', priority: 'Critical' },
  { id: 2, task: 'HVAC Duct Installation Inspection', project: 'Metropolitan Transit Hub', due: 'Jul 30, 2026', priority: 'High' },
  { id: 3, task: 'Foundation Piling Load Verification', project: 'Harbor Gateway Medical', due: 'Jul 26, 2026', priority: 'Critical' },
];

const TODAY_ACTIVITIES = [
  { id: 1, text: 'Pouring high-strength concrete at elevator core Level 22', time: '08:30 AM', author: 'Marcus Vance' },
  { id: 2, text: 'EHS Inspector completed scaffold toe-board compliance audit', time: '11:15 AM', author: 'Alan Vance' },
  { id: 3, text: 'Midwestern Steel PO #9081 shipment dispatched', time: '01:45 PM', author: 'Elena Rostova' },
];

const RECENT_NOTIFICATIONS = [
  { id: 1, text: 'Safety Warning: Heavy rainfall expected in Phoenix jobsite', time: '20m ago', type: 'warning' },
  { id: 2, text: 'Budget Alert: Structural Steel allocation at 82% utilization', time: '1h ago', type: 'info' },
];

const AI_RECOMMENDATIONS = [
  { id: 1, title: 'Foundation Piling Schedule Risk Mitigation', text: 'Deploy high-capacity soil dewatering pumps to prevent 12-day rain delay.' },
  { id: 2, title: 'Steel Bulk Procurement Arbitrage', text: 'Regional structural steel prices dropped 4.2%. Bulk locking Q3 order saves $140,000.' },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { selectedProjectName, projects } = useProjectContext();

  const totalBudgetSum = projects.reduce((sum, p) => sum + p.budget, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Jobsite Weather Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-subtle">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Enterprise Operations Control
            </h1>
            <Badge variant="info">Active Site: {selectedProjectName}</Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time capital project telemetry, safety index, financial tracking, and schedule risk index.
          </p>
        </div>

        {/* 8. Jobsite Weather Widget Placeholder */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs">
          <Sun className="w-6 h-6 text-amber-500 animate-pulse" />
          <div>
            <span className="font-bold text-slate-800 dark:text-slate-200">Austin, TX Jobsite Weather</span>
            <span className="text-[11px] text-slate-500 block">84°F Sunny | Wind: 8 mph SSE | Humidity: 42%</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card hoverable onClick={() => navigate('/projects')}>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Active Capital Projects</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{projects.length} Sites</h3>
              <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
                <TrendingUp className="w-3 h-3" /> 100% Active Operational
              </span>
            </div>
            <div className="p-3 bg-brand/10 text-brand rounded-xl">
              <FolderKanban className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* 1. Project Health Score Gauge */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Project Health Index</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">94.8 / 100</h3>
              <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
                <ShieldCheck className="w-3 h-3" /> Low Risk Profile
              </span>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-xl">
              <Activity className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        {/* 2. Overall Risk Meter */}
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Schedule Risk Index</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Low (3.2%)</h3>
              <span className="text-[10px] text-amber-600 font-medium flex items-center gap-0.5 mt-1">
                <AlertTriangle className="w-3 h-3" /> 1 Critical Path Risk
              </span>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-500 rounded-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        <Card hoverable onClick={() => navigate('/budget')}>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Portfolio Value</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{formatCurrency(totalBudgetSum)}</h3>
              <span className="text-[10px] text-slate-400 mt-1 block">Approved Capital Allocation</span>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-xl">
              <DollarSign className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 6. Quick Actions Grid */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="w-4 h-4 text-brand" /> Operational Quick Actions
          </CardTitle>
          <CardDescription>Rapid action shortcuts for site engineers and project directors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button variant="outline" size="sm" className="justify-start text-xs" leftIcon={<FolderKanban className="w-4 h-4 text-brand" />} onClick={() => navigate('/projects')}>
              Create Job Site
            </Button>
            <Button variant="outline" size="sm" className="justify-start text-xs" leftIcon={<CheckSquare className="w-4 h-4 text-brand" />} onClick={() => navigate('/tasks')}>
              Create Site Task
            </Button>
            <Button variant="outline" size="sm" className="justify-start text-xs" leftIcon={<DollarSign className="w-4 h-4 text-brand" />} onClick={() => navigate('/budget')}>
              Add Budget Allocation
            </Button>
            <Button variant="outline" size="sm" className="justify-start text-xs" leftIcon={<ShieldCheck className="w-4 h-4 text-brand" />} onClick={() => navigate('/safety')}>
              Log Safety Hazard
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 7. Construction Progress Timeline Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Planned vs. Actual Milestone Completion (%)</CardTitle>
            <CardDescription>Enterprise schedule performance S-Curve analysis</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_SERIES}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v: any) => [`${v}%`, 'Completion']} />
                <Area type="monotone" dataKey="planned" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.15} strokeWidth={2} name="Planned Target" />
                <Area type="monotone" dataKey="actual" stroke="#C96A1B" fill="#C96A1B" fillOpacity={0.25} strokeWidth={3} name="Actual Progress" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 9. Recent AI Recommendations Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand" /> Construction Intelligence Insights
            </CardTitle>
            <CardDescription>Predictive recommendations for schedule & cost optimization</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {AI_RECOMMENDATIONS.map((rec) => (
              <div key={rec.id} className="p-3 bg-amber-500/5 dark:bg-amber-950/30 rounded-lg border border-amber-500/20 text-xs space-y-1">
                <span className="font-bold text-amber-600 dark:text-amber-400 block">{rec.title}</span>
                <p className="text-slate-600 dark:text-slate-300 leading-tight">{rec.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Deadlines & Today's Activities & Notifications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3. Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand" /> Critical Milestone Deadlines
            </CardTitle>
            <CardDescription>High priority tasks nearing target completion date</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {UPCOMING_DEADLINES.map((dl) => (
              <div key={dl.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">{dl.task}</span>
                  <Badge variant={dl.priority === 'Critical' ? 'danger' : 'warning'}>{dl.priority}</Badge>
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500">
                  <span>{dl.project}</span>
                  <span className="font-medium text-brand">{dl.due}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 4. Today's Activities Feed */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" /> Today's Site Log Activity
            </CardTitle>
            <CardDescription>Live jobsite updates from superintendents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {TODAY_ACTIVITIES.map((act) => (
              <div key={act.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>{act.author}</span>
                  <span>{act.time}</span>
                </div>
                <p className="font-medium text-slate-800 dark:text-slate-200 leading-tight">{act.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 5. Recent Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4 text-brand" /> Site System Alerts
            </CardTitle>
            <CardDescription>High priority notifications and telemetry updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {RECENT_NOTIFICATIONS.map((n) => (
              <div key={n.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <Badge variant={n.type === 'warning' ? 'warning' : 'info'}>{n.type.toUpperCase()}</Badge>
                  <span className="text-[10px] text-slate-400">{n.time}</span>
                </div>
                <p className="font-medium text-slate-800 dark:text-slate-200 leading-tight mt-1">{n.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
