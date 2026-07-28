import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { initialDocuments } from '../services/projectService';
import { DocumentItem } from '../types';
import { FileText, Upload, Search, Download } from 'lucide-react';

export const Documents: React.FC = () => {
  const [docs, setDocs] = useState<DocumentItem[]>(initialDocuments);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [category, setCategory] = useState<'Blueprint' | 'Contract' | 'Permit' | 'Safety Log' | 'Invoice'>('Blueprint');

  const filteredDocs = docs.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      projectId: 'proj-01',
      title: newTitle.endsWith('.pdf') ? newTitle : `${newTitle}.pdf`,
      category,
      size: '3.4 MB',
      updatedAt: new Date().toISOString().split('T')[0],
      author: 'Marcus Vance',
      version: 'v1.0',
    };

    setDocs([newDoc, ...docs]);
    setIsModalOpen(false);
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-brand" /> Document Control Center
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Blueprints, structural engineering revisions, permits, and prime contracts.
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Upload className="w-4 h-4" />}
          onClick={() => setIsModalOpen(true)}
        >
          Upload Document
        </Button>
      </div>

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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document File Name</TableHead>
                <TableHead>Classification</TableHead>
                <TableHead>File Size</TableHead>
                <TableHead>Revision</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead>Last Modified</TableHead>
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
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload Construction Document"
        description="Attach blueprints, specs, or contracts to Apex Tower Phase II."
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleUpload}>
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
            placeholder="e.g. Apex_Tower_MEP_Schematics_Rev2.pdf"
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="Blueprint">Blueprint / CAD Drawing</option>
              <option value="Contract">Prime Contract / Subcontract</option>
              <option value="Permit">City Building Permit</option>
              <option value="Safety Log">Environmental / Safety Log</option>
              <option value="Invoice">Procurement Invoice</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};
