import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Mail, Globe, Calendar, User } from 'lucide-react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { LeadForm } from '../components/leads/LeadForm';
import { PageLoader } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/States';
import { leadsApi } from '../api/leads';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import type { Lead, LeadFormData } from '../types';

export const LeadDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.ADMIN;
  const [lead, setLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    const fetchLead = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const response = await leadsApi.getLeadById(id);
        setLead(response.data || null);
      } catch (err: unknown) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        setError(axiosErr.response?.data?.message || 'Failed to fetch lead');
      } finally {
        setIsLoading(false);
      }
    };
    fetchLead();
  }, [id]);

  const handleEdit = async (data: LeadFormData) => {
    if (!id) return;
    await leadsApi.updateLead(id, data);
    const response = await leadsApi.getLeadById(id);
    setLead(response.data || null);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!id) return;
    await leadsApi.deleteLead(id);
    navigate('/');
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
    });

  if (isLoading) return <DashboardLayout><PageLoader /></DashboardLayout>;
  if (error || !lead) return <DashboardLayout><ErrorState message={error || 'Lead not found'} onRetry={() => window.location.reload()} /></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm transition-colors hover:opacity-80 cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft size={16} /> Back to Leads
        </button>

        <div className="rounded-2xl shadow-sm overflow-hidden" style={{ backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)' }}>
          <div className="px-6 py-8" style={{ background: `linear-gradient(to right, var(--color-primary), var(--color-primary-end))` }}>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text-on-primary)' }}>{lead.name}</h1>
                <p className="text-sm" style={{ color: 'var(--color-hero-text-secondary)' }}>{lead.email}</p>
              </div>
              <Badge variant={lead.status}>{lead.status}</Badge>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Mail size={16} />, label: 'Email', value: lead.email },
                { icon: <Globe size={16} />, label: 'Source', value: lead.source },
                { icon: <User size={16} />, label: 'Created By', value: lead.createdBy?.name || 'Unknown' },
                { icon: <Calendar size={16} />, label: 'Created At', value: formatDate(lead.createdAt) },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 p-3 rounded-xl" style={{ backgroundColor: 'var(--color-bg-hover)' }}>
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--color-bg-card)', color: 'var(--color-text-muted)' }}>{item.icon}</div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.label}</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--color-text-heading)' }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
              <Button variant="secondary" onClick={() => setIsEditing(true)}><Pencil size={14} /> Edit</Button>
              {isAdmin && <Button variant="danger" onClick={() => setShowDelete(true)}><Trash2 size={14} /> Delete</Button>}
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title="Edit Lead">
        <LeadForm initialData={lead} onSubmit={handleEdit} onCancel={() => setIsEditing(false)} isEdit />
      </Modal>

      <Modal isOpen={showDelete} onClose={() => setShowDelete(false)} title="Delete Lead" size="sm">
        <div className="space-y-4">
          <p className="text-sm" style={{ color: 'var(--color-text-body)' }}>
            Are you sure you want to delete <span className="font-medium" style={{ color: 'var(--color-text-heading)' }}>{lead.name}</span>? This cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setShowDelete(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
