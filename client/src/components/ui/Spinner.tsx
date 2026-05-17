import React from 'react';

export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className="flex items-center justify-center">
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-2`}
        style={{
          borderColor: 'var(--color-border)',
          borderTopColor: 'var(--color-primary)',
        }}
      />
    </div>
  );
};

export const PageLoader: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-12 w-12 animate-spin rounded-full border-3"
          style={{
            borderColor: 'var(--color-border)',
            borderTopColor: 'var(--color-primary)',
          }}
        />
        <p className="text-sm animate-pulse" style={{ color: 'var(--color-text-muted)' }}>
          Loading...
        </p>
      </div>
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 rounded-xl animate-pulse"
          style={{ backgroundColor: 'var(--color-bg-hover)' }}
        >
          <div className="h-4 w-32 rounded" style={{ backgroundColor: 'var(--color-bg-skeleton)' }} />
          <div className="h-4 w-48 rounded" style={{ backgroundColor: 'var(--color-bg-skeleton)' }} />
          <div className="h-4 w-20 rounded" style={{ backgroundColor: 'var(--color-bg-skeleton)' }} />
          <div className="h-4 w-24 rounded" style={{ backgroundColor: 'var(--color-bg-skeleton)' }} />
          <div className="h-4 w-28 rounded flex-1" style={{ backgroundColor: 'var(--color-bg-skeleton)' }} />
        </div>
      ))}
    </div>
  );
};
