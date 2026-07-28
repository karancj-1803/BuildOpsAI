import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { initialBudget } from '../services/projectService';
import { formatCurrency } from '../utils/formatters';
import { DollarSign, TrendingDown } from 'lucide-react';

export const Budget: React.FC = () => {
  const totalAllocated = initialBudget.reduce((acc, curr) => acc + curr.allocated, 0);
  const totalSpent = initialBudget.reduce((acc, curr) => acc + curr.spent, 0);
  const totalCommitted = initialBudget.reduce((acc, curr) => acc + curr.committed, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-brand" /> Cost Management & Budget Allocation
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Apex Tower Phase II capital allocation, spent to date, and vendor commitments.
        </p>
      </div>

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-semibold text-slate-500">Total Approved Budget</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{formatCurrency(totalAllocated)}</h3>
            <span className="text-[10px] text-slate-400 mt-1 block">Baseline Budget FY2026</span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-semibold text-slate-500">Total Expenditure</p>
            <h3 className="text-2xl font-bold text-brand mt-1">{formatCurrency(totalSpent)}</h3>
            <span className="text-[10px] text-emerald-600 font-medium mt-1 flex items-center gap-0.5">
              <TrendingDown className="w-3 h-3" /> Within 2.4% variance target
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-semibold text-slate-500">Committed Contracts</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{formatCurrency(totalCommitted)}</h3>
            <span className="text-[10px] text-slate-400 mt-1 block">Issued Subcontract POs</span>
          </CardContent>
        </Card>
      </div>

      {/* Budget Breakdown Table */}
      <Card>
        <CardHeader>
          <CardTitle>Category Variance Breakdown</CardTitle>
          <CardDescription>Line item tracking of allocated funds versus actual disbursements</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cost Category</TableHead>
                <TableHead>Allocated Budget</TableHead>
                <TableHead>Spent to Date</TableHead>
                <TableHead>Committed POs</TableHead>
                <TableHead>Remaining Balance</TableHead>
                <TableHead>Health</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {initialBudget.map((b) => {
                const remaining = b.allocated - (b.spent + b.committed);
                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-semibold text-slate-900 dark:text-slate-100">{b.category}</TableCell>
                    <TableCell>{formatCurrency(b.allocated)}</TableCell>
                    <TableCell className="font-medium text-brand">{formatCurrency(b.spent)}</TableCell>
                    <TableCell>{formatCurrency(b.committed)}</TableCell>
                    <TableCell className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(remaining)}</TableCell>
                    <TableCell>
                      {remaining > 0 ? (
                        <Badge variant="success">On Budget</Badge>
                      ) : (
                        <Badge variant="danger">Overrun Risk</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};
