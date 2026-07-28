import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { useBudget } from '../hooks/useBudget';
import { useProjectContext } from '../contexts/ProjectContext';
import { formatCurrency } from '../utils/formatters';
import { DollarSign, TrendingDown, Loader2, Plus, Trash2, PieChart as PieIcon, LineChart as LineIcon, Activity, CheckCircle, Clock } from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  CartesianGrid
} from 'recharts';

const ALLOCATION_PIE_DATA = [
  { name: 'Labour', value: 35, color: '#C96A1B' },
  { name: 'Materials', value: 30, color: '#3B82F6' },
  { name: 'Equipment', value: 15, color: '#EAB308' },
  { name: 'Subcontractors', value: 15, color: '#10B981' },
  { name: 'Miscellaneous', value: 5, color: '#8B5CF6' },
];

const MONTHLY_TREND_DATA = [
  { month: 'Jan', expenditure: 1200000 },
  { month: 'Feb', expenditure: 2400000 },
  { month: 'Mar', expenditure: 3800000 },
  { month: 'Apr', expenditure: 5100000 },
  { month: 'May', expenditure: 7400000 },
  { month: 'Jun', expenditure: 9800000 },
  { month: 'Jul', expenditure: 12200000 },
];

const BUDGET_TIMELINE = [
  { id: 1, action: 'Budget Revision Approved', detail: 'Additional $2.5M allocated for Foundation Deep Drilling', date: '2h ago', icon: CheckCircle, color: 'text-emerald-500' },
  { id: 2, action: 'Subcontract Expense Added', detail: 'Midwestern Steel Fabrication issued PO #PO-9081 for $184,000', date: '5h ago', icon: Activity, color: 'text-blue-500' },
  { id: 3, action: 'Equipment Cost Updated', detail: 'Crane rental invoice processed for $45,000', date: '1d ago', icon: Clock, color: 'text-amber-500' },
];

export const Budget: React.FC = () => {
  const { selectedProjectId, selectedProjectName, projects } = useProjectContext();
  const { budgetItems, isLoading, createBudgetItem, deleteBudgetItem } = useBudget(selectedProjectId || undefined);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetProjectId, setTargetProjectId] = useState<string>(selectedProjectId || (projects[0]?.id || ''));
  const [category, setCategory] = useState('');
  const [allocated, setAllocated] = useState('');
  const [spent, setSpent] = useState('0');
  const [committed, setCommitted] = useState('0');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAllocated = budgetItems.reduce((acc, curr) => acc + curr.allocated, 0);
  const totalSpent = budgetItems.reduce((acc, curr) => acc + curr.spent, 0);
  const totalCommitted = budgetItems.reduce((acc, curr) => acc + curr.committed, 0);

  const budgetUsageRatio = totalAllocated > 0 ? ((totalSpent + totalCommitted) / totalAllocated) * 100 : 0;
  const healthStatus = budgetUsageRatio < 75 ? 'Green' : budgetUsageRatio < 90 ? 'Yellow' : 'Red';

  const topCostCategoriesData = budgetItems
    .map((b) => ({
      category: b.category.length > 18 ? b.category.substring(0, 18) + '...' : b.category,
      allocated: b.allocated / 1000000,
      spent: b.spent / 1000000,
    }))
    .slice(0, 5);

  const handleAddBudgetItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category.trim()) return;

    setIsSubmitting(true);
    try {
      const projId = targetProjectId || selectedProjectId || (projects[0]?.id || 'e797988b-d49c-4045-ae50-6f6e08dd46f1');
      await createBudgetItem({
        project_id: projId,
        category,
        allocated: parseFloat(allocated) || 0,
        spent: parseFloat(spent) || 0,
        committed: parseFloat(committed) || 0,
      });
      setIsModalOpen(false);
      setCategory('');
      setAllocated('');
      setSpent('0');
      setCommitted('0');
    } catch (err: any) {
      alert(err.message || 'Failed to add budget item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (confirm('Are you sure you want to delete this budget line item?')) {
      try {
        await deleteBudgetItem(id);
      } catch (err: any) {
        alert(err.message || 'Failed to delete budget item');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-brand" /> Cost Management & Budget Intelligence
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedProjectName}</span> financial breakdown, expenditure trend, and cost allocation analysis.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setTargetProjectId(selectedProjectId || (projects[0]?.id || ''));
            setIsModalOpen(true);
          }}
        >
          Add Budget Line Item
        </Button>
      </div>

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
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
              <TrendingDown className="w-3 h-3" /> Within variance target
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

        {/* 3. Budget Health Gauge Card */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">Budget Health Gauge</p>
              <Badge variant={healthStatus === 'Green' ? 'success' : healthStatus === 'Yellow' ? 'warning' : 'danger'}>
                {healthStatus} ({budgetUsageRatio.toFixed(1)}%)
              </Badge>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  healthStatus === 'Green' ? 'bg-emerald-500' : healthStatus === 'Yellow' ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${Math.min(budgetUsageRatio, 100)}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-400 mt-2 block">Threshold: &lt;75% Green, &lt;90% Yellow, &gt;90% Red</span>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Budget Allocation Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-brand" /> Budget Allocation Breakdown
            </CardTitle>
            <CardDescription>Capital division across major construction categories</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ALLOCATION_PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ALLOCATION_PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => [`${value}%`, 'Allocation']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 2. Monthly Spending Trend Line Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <LineIcon className="w-4 h-4 text-brand" /> Monthly Expenditure Trend ($ USD)
            </CardTitle>
            <CardDescription>Cumulative site disbursement across FY2026</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${v / 1000000}M`} />
                <Tooltip formatter={(value: any) => [formatCurrency(Number(value)), 'Expenditure']} />
                <Line type="monotone" dataKey="expenditure" stroke="#C96A1B" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Cost Categories & Recent Budget Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 5. Top Cost Categories Horizontal Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Top Cost Categories ($ Millions)</CardTitle>
            <CardDescription>Comparison of allocated vs. spent capital across major work items</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCostCategoriesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${v}M`} />
                <YAxis type="category" dataKey="category" stroke="#94a3b8" fontSize={11} width={130} />
                <Tooltip formatter={(value: any) => [`$${value}M`, 'Amount']} />
                <Legend />
                <Bar dataKey="allocated" fill="#3B82F6" name="Allocated ($M)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="spent" fill="#C96A1B" name="Spent ($M)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 4. Recent Budget Activities Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand" /> Budget Activity Timeline
            </CardTitle>
            <CardDescription>Audit log of budget approvals & contract edits</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {BUDGET_TIMELINE.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.id} className="flex items-start gap-3 text-xs border-b border-slate-100 dark:border-slate-800 pb-3 last:border-0">
                  <div className={`p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 ${item.color} shrink-0`}>
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{item.action}</span>
                      <span className="text-[10px] text-slate-400">{item.date}</span>
                    </div>
                    <p className="text-slate-500 mt-0.5 text-[11px] leading-tight">{item.detail}</p>
                  </div>
                </div>
              );
            })}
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
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-6 h-6 text-brand animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cost Category</TableHead>
                  <TableHead>Allocated Budget</TableHead>
                  <TableHead>Spent to Date</TableHead>
                  <TableHead>Committed POs</TableHead>
                  <TableHead>Remaining Balance</TableHead>
                  <TableHead>Health</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {budgetItems.map((b) => {
                  const remaining = b.allocated - (b.spent + b.committed);
                  return (
                    <TableRow key={b.id}>
                      <TableCell className="font-semibold text-slate-900 dark:text-slate-100">{b.category}</TableCell>
                      <TableCell>{formatCurrency(b.allocated)}</TableCell>
                      <TableCell className="font-medium text-brand">{formatCurrency(b.spent)}</TableCell>
                      <TableCell>{formatCurrency(b.committed)}</TableCell>
                      <TableCell className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(remaining)}</TableCell>
                      <TableCell>
                        {remaining >= 0 ? (
                          <Badge variant="success">On Budget</Badge>
                        ) : (
                          <Badge variant="danger">Overrun Risk</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <button
                          onClick={() => handleDeleteItem(b.id)}
                          className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add Budget Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Budget Line Item"
        description="Allocate funds for a specific construction work package."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddBudgetItem} isLoading={isSubmitting}>
              Add Line Item
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddBudgetItem} className="space-y-4">
          <Input
            label="Work Package / Cost Category"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Electrical & Substation Installation"
          />

          <Input
            label="Allocated Budget ($ USD)"
            type="number"
            required
            value={allocated}
            onChange={(e) => setAllocated(e.target.value)}
            placeholder="5000000"
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Spent to Date ($ USD)"
              type="number"
              value={spent}
              onChange={(e) => setSpent(e.target.value)}
            />
            <Input
              label="Committed POs ($ USD)"
              type="number"
              value={committed}
              onChange={(e) => setCommitted(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
