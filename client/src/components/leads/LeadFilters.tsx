import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { LeadStatus, LeadSource } from '../../types';
import type { SortOrder } from '../../types';

interface LeadFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  source: string;
  onSourceChange: (value: string) => void;
  sort: SortOrder;
  onSortChange: (value: SortOrder) => void;
}

const statusOptions = [
  { value: LeadStatus.NEW, label: 'New' },
  { value: LeadStatus.CONTACTED, label: 'Contacted' },
  { value: LeadStatus.QUALIFIED, label: 'Qualified' },
  { value: LeadStatus.LOST, label: 'Lost' },
];

const sourceOptions = [
  { value: LeadSource.WEBSITE, label: 'Website' },
  { value: LeadSource.INSTAGRAM, label: 'Instagram' },
  { value: LeadSource.REFERRAL, label: 'Referral' },
];

const sortOptions = [
  { value: 'latest', label: 'Latest First' },
  { value: 'oldest', label: 'Oldest First' },
];

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
  sort,
  onSortChange,
}) => {
  return (
    <div
      className="rounded-2xl p-4 shadow-sm"
      style={{
        backgroundColor: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
      }}
    >
      <div className="flex items-center gap-2 mb-3 text-sm font-medium" style={{ color: 'var(--color-text-body)' }}>
        <SlidersHorizontal size={14} />
        Filters
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          icon={<Search size={16} />}
        />
        <Select
          options={statusOptions}
          value={status}
          onChange={onStatusChange}
          placeholder="All Statuses"
        />
        <Select
          options={sourceOptions}
          value={source}
          onChange={onSourceChange}
          placeholder="All Sources"
        />
        <Select
          options={sortOptions}
          value={sort}
          onChange={(v) => onSortChange(v as SortOrder)}
          placeholder="Sort by"
        />
      </div>
    </div>
  );
};
