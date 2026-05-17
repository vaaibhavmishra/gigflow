import React, { useState } from 'react';
import { Plus, Download } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { LeadTable } from '../components/leads/LeadTable';
import { LeadFilters } from '../components/leads/LeadFilters';
import { LeadForm } from '../components/leads/LeadForm';
import { Pagination } from '../components/leads/Pagination';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { PageLoader } from '../components/ui/Spinner';
import { EmptyState, ErrorState } from '../components/ui/States';
import { useLeads } from '../hooks/useLeads';
import { useDebounce } from '../hooks/useDebounce';
import { leadsApi } from '../api/leads';
import { LeadStatus, LeadSource } from '../types';
import type { Lead, LeadFormData, SortOrder } from '../types';

export const DashboardPage: React.FC = () => {
  const { leads, pagination, isLoading, error, filters, setFilters, refetch } = useLeads();
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 400);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  React.useEffect(() => {
    setFilters((prev) => ({ ...prev, search: debouncedSearch || undefined, page: 1 }));
  }, [debouncedSearch, setFilters]);

  const handleCreate = async (data: LeadFormData) => {
    await leadsApi.createLead(data);
    setShowCreateModal(false);
    refetch();
  };

  const handleEdit = async (data: LeadFormData) => {
    if (!editingLead) return;
    await leadsApi.updateLead(editingLead._id, data);
    setEditingLead(null);
    refetch();
  };

  const handleDelete = async () => {
    if (!deletingLead) return;
    await leadsApi.deleteLead(deletingLead._id);
    setDeletingLead(null);
    refetch();
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await leadsApi.exportCSV({ status: filters.status, source: filters.source, search: filters.search, sort: filters.sort });
    } catch { /* noop */ } finally { setIsExporting(false); }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-heading)' }}>Leads</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>Manage and track all your leads in one place.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={handleExport} isLoading={isExporting}><Download size={16} />Export CSV</Button>
            <Button onClick={() => setShowCreateModal(true)}><Plus size={16} />Add Lead</Button>
          </div>
        </div>

        <LeadFilters search={searchInput} onSearchChange={setSearchInput} status={filters.status || ''} onStatusChange={(v) => setFilters((prev) => ({ ...prev, status: (v || undefined) as LeadStatus | undefined, page: 1 }))} source={filters.source || ''} onSourceChange={(v) => setFilters((prev) => ({ ...prev, source: (v || undefined) as LeadSource | undefined, page: 1 }))} sort={filters.sort || 'latest'} onSortChange={(v: SortOrder) => setFilters((prev) => ({ ...prev, sort: v, page: 1 }))} />

        {isLoading ? <PageLoader /> : error ? <ErrorState message={error} onRetry={refetch} /> : leads.length === 0 ? <EmptyState title="No leads found" description="Try adjusting your filters or add a new lead to get started." /> : (
          <>
            <LeadTable leads={leads} onEdit={(lead) => setEditingLead(lead)} onDelete={(lead) => setDeletingLead(lead)} />
            {pagination && <Pagination pagination={pagination} onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))} />}
          </>
        )}
      </div>

      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Add New Lead">
        <LeadForm onSubmit={handleCreate} onCancel={() => setShowCreateModal(false)} />
      </Modal>

      <Modal isOpen={!!editingLead} onClose={() => setEditingLead(null)} title="Edit Lead">
        {editingLead && <LeadForm initialData={editingLead} onSubmit={handleEdit} onCancel={() => setEditingLead(null)} isEdit />}
      </Modal>

      <Modal isOpen={!!deletingLead} onClose={() => setDeletingLead(null)} title="Delete Lead" size="sm">
        <div className="space-y-4">
          <p className="text-sm" style={{ color: 'var(--color-text-body)' }}>
            Are you sure you want to delete <span className="font-medium" style={{ color: 'var(--color-text-heading)' }}>{deletingLead?.name}</span>? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeletingLead(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default DashboardPage;
