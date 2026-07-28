import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { useSafety } from '../hooks/useSafety';
import { useProjectContext } from '../contexts/ProjectContext';
import { ShieldCheck, AlertOctagon, HardHat, Loader2, Activity, CheckSquare } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid
} from 'recharts';

const INCIDENT_TREND_DATA = [
  { month: 'Jan', incidents: 4 },
  { month: 'Feb', incidents: 2 },
  { month: 'Mar', incidents: 3 },
  { month: 'Apr', incidents: 1 },
  { month: 'May', incidents: 2 },
  { month: 'Jun', incidents: 1 },
  { month: 'Jul', incidents: 0 },
];

const SEVERITY_BREAKDOWN_DATA = [
  { name: 'Near Miss', value: 60, color: '#F59E0B' },
  { name: 'Minor', value: 30, color: '#3B82F6' },
  { name: 'Moderate', value: 8, color: '#EF4444' },
  { name: 'Severe', value: 2, color: '#991B1B' },
];

const CHECKLIST_ITEMS = [
  { title: 'PPE Compliance Inspection', score: 100, total: 100 },
  { title: 'Scaffolding & Perimeter Guardrails', score: 96, total: 100 },
  { title: 'Electrical Box Grounding & Lockout', score: 94, total: 100 },
  { title: 'Trenching Shoring & Excavation', score: 98, total: 100 },
];

const OPEN_SAFETY_ISSUES = [
  { id: 'INC-204', title: 'Unsecured Scaffold Board at Level 4 East', severity: 'Near Miss', assignee: 'Alan Vance', status: 'Under Investigation' },
];

export const Safety: React.FC = () => {
  const { selectedProjectId, selectedProjectName } = useProjectContext();
  const { safetyReports, isLoading } = useSafety(selectedProjectId || undefined);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-brand" /> Site Safety & Environmental Compliance
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          EHS safety inspections, incident reporting, and OSHA compliance checklist for <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedProjectName}</span>.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Days Without Incident</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">342 Days</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-500 rounded-lg">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Open Incidents</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">1 Active Log</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-lg">
              <HardHat className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Safety Score Gauge</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">98.4 / 100</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-lg">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">OSHA Compliance Rate</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">99.1%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Safety Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incident Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand" /> Monthly Safety Incident Trend
            </CardTitle>
            <CardDescription>Frequency of site near-misses and EHS incidents</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={INCIDENT_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip formatter={(v: any) => [v, 'Incidents']} />
                <Area type="monotone" dataKey="incidents" stroke="#C96A1B" fill="#C96A1B" fillOpacity={0.2} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Incident Severity Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Incident Severity Classification</CardTitle>
            <CardDescription>Categorization of site EHS logs by severity</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={SEVERITY_BREAKDOWN_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {SEVERITY_BREAKDOWN_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Checklist Completion & Open Issues Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Safety Checklist Completion */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Safety Checklist Completion Rate</CardTitle>
            <CardDescription>Daily site inspection audit checklist compliance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {CHECKLIST_ITEMS.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{item.title}</span>
                  <span className="text-brand">{item.score}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-brand rounded-full transition-all duration-500" style={{ width: `${item.score}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Open Issues Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-amber-500">
              <AlertOctagon className="w-4 h-4" /> Active Open Safety Hazards
            </CardTitle>
            <CardDescription>Outstanding EHS audit actions requiring remediation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {OPEN_SAFETY_ISSUES.map((issue) => (
              <div key={issue.id} className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-lg border border-amber-200 dark:border-amber-900 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-white">{issue.title}</span>
                  <Badge variant="warning">{issue.severity}</Badge>
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500">
                  <span>Auditor: {issue.assignee}</span>
                  <span className="text-amber-600 font-semibold">{issue.status}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main Incident Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Site Safety Incident Log</CardTitle>
          <CardDescription>Track near misses, hazards, and safety audit findings</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-6 h-6 text-brand animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Incident Ref</TableHead>
                  <TableHead>Job Site</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Observation Title</TableHead>
                  <TableHead>Inspection Date</TableHead>
                  <TableHead>Auditor</TableHead>
                  <TableHead>Resolution Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {safetyReports.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-bold text-slate-700 dark:text-slate-300">{s.id}</TableCell>
                    <TableCell className="font-semibold text-slate-800 dark:text-slate-200">{s.projectName}</TableCell>
                    <TableCell>
                      {(s.severity as any) === 'Near Miss' || (s.severity as any) === 'NEAR_MISS' ? (
                        <Badge variant="warning">Near Miss</Badge>
                      ) : (s.severity as any) === 'Moderate' || (s.severity as any) === 'MODERATE' ? (
                        <Badge variant="danger">Moderate</Badge>
                      ) : (
                        <Badge variant="info">{s.severity}</Badge>
                      )}
                    </TableCell>
                    <TableCell>{s.title}</TableCell>
                    <TableCell>{s.date}</TableCell>
                    <TableCell>{s.inspector}</TableCell>
                    <TableCell>
                      {(s.status as any) === 'Resolved' || (s.status as any) === 'RESOLVED' ? (
                        <Badge variant="success">Resolved</Badge>
                      ) : (
                        <Badge variant="warning">Under Investigation</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
