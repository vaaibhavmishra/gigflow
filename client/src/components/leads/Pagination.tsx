import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginationMeta } from '../../types';

interface PaginationProps {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ pagination, onPageChange }) => {
  const { page, totalPages, total, limit } = pagination;

  if (totalPages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  // Generate page numbers to show
  const getPageNumbers = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');

      const startPage = Math.max(2, page - 1);
      const endPage = Math.min(totalPages - 1, page + 1);

      for (let i = startPage; i <= endPage; i++) pages.push(i);

      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-4">
      <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
        Showing <span className="font-medium" style={{ color: 'var(--color-text-label)' }}>{start}</span> to{' '}
        <span className="font-medium" style={{ color: 'var(--color-text-label)' }}>{end}</span> of{' '}
        <span className="font-medium" style={{ color: 'var(--color-text-label)' }}>{total}</span> results
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="p-2 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:opacity-80 cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ChevronLeft size={16} />
        </button>

        {getPageNumbers().map((p, idx) =>
          typeof p === 'string' ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 text-sm"
              style={{ color: 'var(--color-text-faint)' }}
            >
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className="min-w-[36px] h-9 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer"
              style={
                p === page
                  ? {
                      backgroundColor: 'var(--color-primary)',
                      color: 'var(--color-text-on-primary)',
                      boxShadow: `0 4px 6px -1px var(--color-primary-shadow)`,
                    }
                  : {
                      color: 'var(--color-text-body)',
                    }
              }
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="p-2 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:opacity-80 cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
