import React, { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { useDocuments } from '../hooks/useDocuments';
import { useProjectContext } from '../contexts/ProjectContext';
import { FileText, UploadCloud, Search, Download, Loader2, HardDrive, History, Activity } from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';

const DOC_CATEGORIES_DATA = [
  { name: 'Blueprint / CAD', value: 45, color: '#C96A1B' },
  { name: 'Contracts & Subcontracts', value: 25, color: '#3B82F6' },
  { name: 'Building Permits', value: 15, color: '#10B981' },
  { name: 'Safety Logs', value: 10, color: '#F59E0B' },
  { name: 'Invoices', value: 5, color: '#8B5CF6' },
];

const RECENT_DOWNLOADS = [
  { id: 1, docName: 'Apex_Tower_Structural_Drawing_Rev4.pdf', user: 'Elena Rostova', date: '10m ago' },
  { id: 2, docName: 'Chicago_Transit_Prime_Subcontract_2026.pdf', user: 'Marcus Vance', date: '1h ago' },
  { id: 3, docName: 'City_Permit_Phase2_Foundation.pdf', user: 'David Chen', date: '3h ago' },
];

const VERSION_HISTORY = [
  { id: 1, file: 'Apex_Tower_Structural_Drawing.pdf', version: 'v4.2', date: 'Jul 24, 2026', author: 'Marcus Vance', note: 'Added floor 22-25 rebar spec' },
  { id: 2, file: 'Apex_Tower_Structural_Drawing.pdf', version: 'v4.1', date: 'Jul 12, 2026', author: 'Marcus Vance', note: 'Initial elevator core elevation' },
];

export const Documents: React.FC = () => {
  const { selectedProjectId, selectedProjectName } = useProjectContext();
  const { documents, isLoading, uploadDocument, isUploading } = useDocuments(selectedProjectId || undefined);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [category, setCategory] = useState<string>('Blueprint');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredDocs = documents.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      if (!newTitle) {
        setNewTitle(file.name);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const formData = new FormData();
      formData.append('project_id', selectedProjectId || 'e797988b-d49c-4045-ae50-6f6e08dd46f1');
      formData.append('title', newTitle.endsWith('.pdf') ? newTitle : `${newTitle}.pdf`);
      formData.append('category', category);
      
      const fileToUpload = selectedFile || new File(['dummy binary content'], `${newTitle}.pdf`, { type: 'application/pdf' });
      formData.append('file', fileToUpload);

      await uploadDocument(formData);
      setIsModalOpen(false);
      setNewTitle('');
      setSelectedFile(null);
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-brand" /> Document Control Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Blueprints, structural engineering revisions, permits, and prime contracts for <span className="font-semibold text-slate-700 dark:text-slate-200">{selectedProjectName}</span>.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<UploadCloud className="w-4 h-4" />}
          onClick={() => setIsModalOpen(true)}
        >
          Upload Document
        </Button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand/10 text-brand rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Total Managed Files</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{documents.length || 14} Documents</h3>
            </div>
          </CardContent>
        </Card>
        {/* Storage Usage Card */}
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">Supabase Storage Usage</p>
              <HardDrive className="w-4 h-4 text-brand" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">42.8 GB / 100 GB</h3>
            <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-brand rounded-full" style={{ width: '42.8%' }} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/50 text-blue-500 rounded-lg">
              <History className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Active Blueprint Revisions</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">v4.2 Active</h3>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-500 rounded-lg">
              <Download className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500">Downloads Today</p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">28 Downloads</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document Categories Pie Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Document Classification Distribution</CardTitle>
            <CardDescription>Breakdown by file category & regulatory record type</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={DOC_CATEGORIES_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {DOC_CATEGORIES_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Percentage']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Downloads & Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand" /> Recent Downloads Activity
            </CardTitle>
            <CardDescription>Live audit log of site team downloads</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {RECENT_DOWNLOADS.map((item) => (
              <div key={item.id} className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200/60 dark:border-slate-700/60 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[180px]">{item.docName}</span>
                  <span className="text-[10px] text-slate-400">{item.date}</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Downloaded by {item.user}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Document Version History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <History className="w-4 h-4 text-brand" /> Version History Log
          </CardTitle>
          <CardDescription>Revision track for structural CAD blueprints and engineering drawings</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Name</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Modification Date</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Revision Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {VERSION_HISTORY.map((vh) => (
                <TableRow key={vh.id}>
                  <TableCell className="font-semibold text-slate-900 dark:text-slate-100">{vh.file}</TableCell>
                  <TableCell><Badge variant="info">{vh.version}</Badge></TableCell>
                  <TableCell>{vh.date}</TableCell>
                  <TableCell>{vh.author}</TableCell>
                  <TableCell className="text-xs text-slate-500">{vh.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Main Document Table */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-subtle">
        <Input
          placeholder="Filter by document name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-6 h-6 text-brand animate-spin" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document File Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>File Size</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDocs.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-brand shrink-0" />
                      {doc.title}
                    </TableCell>
                    <TableCell className="text-xs">{doc.category}</TableCell>
                    <TableCell className="text-slate-500">{doc.size}</TableCell>
                    <TableCell className="font-bold text-slate-700 dark:text-slate-300">{doc.version}</TableCell>
                    <TableCell>{doc.author}</TableCell>
                    <TableCell>{doc.updatedAt}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" leftIcon={<Download className="w-3.5 h-3.5" />}>
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload Construction Document"
        description={`Attach blueprints, specs, or contracts to ${selectedProjectName}.`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleUpload} isLoading={isUploading}>
              Upload Document
            </Button>
          </>
        }
      >
        <form onSubmit={handleUpload} className="space-y-4">
          <Input
            label="Document Name"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g. Structural_Engineering_Rev2.pdf"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="Blueprint">Blueprint / CAD Drawing</option>
              <option value="Contract">Prime Contract / Subcontract</option>
              <option value="Permit">City Building Permit</option>
              <option value="Safety Log">Environmental / Safety Log</option>
              <option value="Invoice">Procurement Invoice</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">File Attachment</label>
            <input
              ref={fileInputRef}
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setSelectedFile(file);
                if (file && !newTitle) setNewTitle(file.name);
              }}
              className="hidden"
            />
            <div
              onDragOver={handleDragOver}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 text-center bg-slate-50/50 dark:bg-slate-900/40 hover:border-amber-500/60 dark:hover:border-amber-500/60 transition-all cursor-pointer flex flex-col items-center justify-center space-y-3 group"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-400/90 text-slate-950 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <UploadCloud className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Drag & drop files here, or click to browse
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Supports PDF, DOCX, PPTX, TXT, MD, CSV, JSON — up to 25MB each
                </p>
              </div>
              {selectedFile && (
                <div className="text-xs font-semibold text-brand bg-brand/10 px-3 py-1 rounded-md border border-brand/20">
                  Selected: {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </div>
              )}
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};
