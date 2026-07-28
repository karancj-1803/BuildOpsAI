import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { ShoppingCart, Truck, CheckCircle, Package } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export const Procurement: React.FC = () => {
  const purchaseOrders = [
    { id: 'PO-9081', vendor: 'Midwestern Structural Steel Corp', item: 'Grade 60 Steel Rebar (120 Tons)', cost: 184000, status: 'In Transit', deliveryDate: '2026-08-02' },
    { id: 'PO-9082', vendor: 'Apex Ready-Mix Concrete Inc', item: '5000 PSI High-Strength Concrete', cost: 95000, status: 'Delivered', deliveryDate: '2026-07-25' },
    { id: 'PO-9083', vendor: 'Schindler Elevator Systems', item: 'High-Speed Gearless Traction Units', cost: 420000, status: 'Order Confirmed', deliveryDate: '2026-09-15' },
    { id: 'PO-9084', vendor: 'Pacific Glaze Curtain Wall Ltd', item: 'Double-Pane Low-E Glass Modules', cost: 310000, status: 'Custom Fabrication', deliveryDate: '2026-08-20' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <ShoppingCart className="w-6 h-6 text-brand" /> Procurement & Material Supply Chain
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Purchase order fulfillment, vendor tracking, and material delivery schedules.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Vendor Purchase Orders</CardTitle>
          <CardDescription>Real-time delivery status for critical site materials</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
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
              {purchaseOrders.map((po) => (
                <TableRow key={po.id}>
                  <TableCell className="font-bold text-brand">{po.id}</TableCell>
                  <TableCell className="font-semibold text-slate-800 dark:text-slate-200">{po.vendor}</TableCell>
                  <TableCell>{po.item}</TableCell>
                  <TableCell className="font-medium">{formatCurrency(po.cost)}</TableCell>
                  <TableCell>{po.deliveryDate}</TableCell>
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
        </CardContent>
      </Card>
    </div>
  );
};
