import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import type { Lead } from '../../types';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

const formatDate = (dateStr: string): string => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const LeadTable: React.FC<LeadTableProps> = ({ leads, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <div
      className="rounded-2xl shadow-sm overflow-hidden"
      style={{
        backgroundColor: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
      }}
    >
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              {['Name', 'Email', 'Status', 'Source', 'Created'].map((h) => (
                <th
                  key={h}
                  className="text-left px-6 py-3.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {h}
                </th>
              ))}
              <th
                className="text-right px-6 py-3.5 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, idx) => (
              <tr
                key={lead._id}
                className="transition-colors duration-150 group hover:opacity-95"
                style={{
                  borderTop: idx > 0 ? '1px solid var(--color-border)' : undefined,
                }}
              >
                <td className="px-6 py-4">
                  <span className="text-sm font-medium" style={{ color: 'var(--color-text-heading)' }}>
                    {lead.name}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm" style={{ color: 'var(--color-text-body)' }}>
                    {lead.email}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={lead.status}>{lead.status}</Badge>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm" style={{ color: 'var(--color-text-body)' }}>
                    {lead.source}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    {formatDate(lead.createdAt)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => navigate(`/leads/${lead._id}`)}
                      className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                      style={{ color: 'var(--color-text-faint)' }}
                      title="View details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => onEdit(lead)}
                      className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                      style={{ color: 'var(--color-text-faint)' }}
                      title="Edit lead"
                    >
                      <Pencil size={16} />
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => onDelete(lead)}
                        className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                        style={{ color: 'var(--color-text-faint)' }}
                        title="Delete lead"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden">
        {leads.map((lead, idx) => (
          <div
            key={lead._id}
            className="p-4 transition-colors"
            style={{
              borderTop: idx > 0 ? '1px solid var(--color-border)' : undefined,
            }}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-sm font-medium" style={{ color: 'var(--color-text-heading)' }}>
                  {lead.name}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                  {lead.email}
                </p>
              </div>
              <Badge variant={lead.status}>{lead.status}</Badge>
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                <span>{lead.source}</span>
                <span>•</span>
                <span>{formatDate(lead.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => navigate(`/leads/${lead._id}`)}
                  className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--color-text-faint)' }}
                >
                  <Eye size={14} />
                </button>
                <button
                  onClick={() => onEdit(lead)}
                  className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--color-text-faint)' }}
                >
                  <Pencil size={14} />
                </button>
                {isAdmin && (
                  <button
                    onClick={() => onDelete(lead)}
                    className="p-1.5 rounded-lg transition-colors hover:opacity-80 cursor-pointer"
                    style={{ color: 'var(--color-text-faint)' }}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
