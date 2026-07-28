import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { useProcurement } from '../hooks/useProcurement';
import { useProjectContext } from '../contexts/ProjectContext';
import { ShoppingCart, Truck, CheckCircle, Package, Loader2, AlertTriangle, Clock, Award } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid
} from 'recharts';

const VENDOR_PERFORMANCE_DATA = [
  { vendor: 'Midwestern Steel', rating: 98, delivered: 42 },
  { vendor: 'Apex Concrete', rating: 95, delivered: 38 },
  { vendor: 'Glazing Solutions', rating: 88, delivered: 18 },
  { vendor: 'HVAC Supply Co', rating: 92, delivered: 26 },
];

const PO_STATUS_DATA = [
  { name: 'Delivered', value: 65, color: '#10B981' },
  { name: 'In Transit', value: 25, color: '#F59E0B' },
  { name: 'Delayed', value: 10, color: '#EF4444' },
];

const DELAYED_DELIVERIES = [
  { id: 'PO-9042', vendor: 'Glazing Solutions Inc', material: 'Curtain Wall Double-Paned Glass', expected: '2026-07-26', delay: '3 Days', impact: 'High' },
  { id: 'PO-9038', vendor: 'Structural Wire Works', material: 'Post-Tension Tendon Cables', expected: '2026-07-27', delay: '2 Days', impact: 'Medium' },
];

const UPCOMING_DELIVERIES = [
  { id: 'PO-9081', material: 'Grade 60 Steel Rebar (120 Tons)', vendor: 'Midwestern Steel', date: 'Tomorrow, 08:00 AM' },
  { id: 'PO-9085', material: 'Elevator Shaft Concrete Forms', vendor: 'Formwork Express LLC', date: 'Jul 31, 10:30 AM' },
];

export const Procurement: React.FC = () => {
  const { selectedProjectId, selectedProjectName } = useProjectContext();
  const { procurementItems, isLoading } = useProcurement(selectedProjectId || undefined);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <ShoppingCart className="w-6 h-6 text-brand" /> Procurement & Material Supply Chain
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Purchase order fulfillment and material delivery schedules for <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedProjectName}</span>.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-lg">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">In-Transit Shipments</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">4 Active Shipments</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-lg">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Delivered Material Rate</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">96.8% On-Time</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Material Value</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{formatCurrency(1009000)}</h3>
            </div>
          </CardContent>
        </Card>
        {/* Vendor Reliability Score */}
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/50 text-amber-500 rounded-lg">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Vendor Reliability Score</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">94.2 / 100</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Procurement Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vendor Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vendor On-Time Rating (%)</CardTitle>
            <CardDescription>Performance scoring across active material suppliers</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={VENDOR_PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="vendor" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[70, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip formatter={(v: any) => [`${v}%`, 'Reliability Rating']} />
                <Bar dataKey="rating" fill="#C96A1B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Purchase Order Status Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Purchase Order Fulfillment Status</CardTitle>
            <CardDescription>Breakdown of active purchase order statuses</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PO_STATUS_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {PO_STATUS_DATA.map((e, index) => (
                    <Cell key={`cell-${index}`} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Percentage']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Delayed Deliveries & Upcoming Deliveries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delayed Deliveries Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-red-500">
              <AlertTriangle className="w-4 h-4" /> Delayed Material Deliveries
            </CardTitle>
            <CardDescription>Critical path items requiring supplier escalation</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PO Ref</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Delay</TableHead>
                  <TableHead>Schedule Impact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DELAYED_DELIVERIES.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-bold text-brand">{item.id}</TableCell>
                    <TableCell className="font-medium">{item.material}</TableCell>
                    <TableCell className="text-red-500 font-semibold">{item.delay}</TableCell>
                    <TableCell>
                      <Badge variant={item.impact === 'High' ? 'danger' : 'warning'}>{item.impact}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Upcoming Deliveries Widget */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" /> Upcoming Job Site Deliveries
            </CardTitle>
            <CardDescription>Scheduled trucks arriving at main receiving gate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {UPCOMING_DELIVERIES.map((del) => (
              <div key={del.id} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white block">{del.material}</span>
                  <span className="text-[11px] text-slate-500">Vendor: {del.vendor} ({del.id})</span>
                </div>
                <Badge variant="info">{del.date}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main PO Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Vendor Purchase Orders</CardTitle>
          <CardDescription>Real-time delivery status for critical site materials</CardDescription>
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
                  <TableHead>PO Reference</TableHead>
                  <TableHead>Vendor / Supplier</TableHead>
                  <TableHead>Material Specification</TableHead>
                  <TableHead>Total Cost</TableHead>
                  <TableHead>Expected Delivery</TableHead>
                  <TableHead>Fulfillment Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {procurementItems.map((po: any) => (
                  <TableRow key={po.id || po.po_number}>
                    <TableCell className="font-bold text-brand">{po.po_number || po.id}</TableCell>
                    <TableCell className="font-semibold text-slate-800 dark:text-slate-200">{po.vendor}</TableCell>
                    <TableCell>{po.item}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(po.cost)}</TableCell>
                    <TableCell>{po.deliveryDate || po.delivery_date}</TableCell>
                    <TableCell>
                      {po.status === 'Delivered' ? (
                        <Badge variant="success">Delivered</Badge>
                      ) : po.status === 'In Transit' ? (
                        <Badge variant="warning">In Transit</Badge>
                      ) : (
                        <Badge variant="info">{po.status}</Badge>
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
