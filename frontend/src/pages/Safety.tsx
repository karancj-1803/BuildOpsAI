import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { initialSafetyIncidents } from '../services/projectService';
import { ShieldCheck, AlertOctagon, HardHat } from 'lucide-react';

export const Safety: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-brand" /> Site Safety & Environmental Compliance
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          EHS safety inspections, incident reporting, and OSHA compliance compliance checklist.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Days Without Lost Time Incident</p>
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
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">1 Investigation</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-lg">
              <HardHat className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">OSHA Site Rating</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">98.4 / 100</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Site Safety Incident Log</CardTitle>
          <CardDescription>Track near misses, hazards, and safety audit findings</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="whitespace-nowrap">Incident Ref</TableHead>
                <TableHead className="whitespace-nowrap">Job Site</TableHead>
                <TableHead className="whitespace-nowrap">Severity</TableHead>
                <TableHead>Observation Title</TableHead>
                <TableHead className="whitespace-nowrap">Inspection Date</TableHead>
                <TableHead className="whitespace-nowrap">Auditor</TableHead>
                <TableHead className="whitespace-nowrap">Resolution Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {initialSafetyIncidents.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">{s.id}</TableCell>
                  <TableCell className="font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap">{s.projectName}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {s.severity === 'Near Miss' ? (
                      <Badge variant="warning">Near Miss</Badge>
                    ) : s.severity === 'Moderate' ? (
                      <Badge variant="danger">Moderate</Badge>
                    ) : (
                      <Badge variant="info">Minor</Badge>
                    )}
                  </TableCell>
                  <TableCell className="min-w-[220px]">{s.title}</TableCell>
                  <TableCell className="whitespace-nowrap">{s.date}</TableCell>
                  <TableCell className="whitespace-nowrap">{s.inspector}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {s.status === 'Resolved' ? (
                      <Badge variant="success">Resolved</Badge>
                    ) : (
                      <Badge variant="warning">Under Investigation</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
