import React from 'react';
import { Inbox, AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No data found',
  description = 'There are no items to display right now.',
  icon,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="p-4 rounded-2xl mb-4" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
        {icon || <Inbox size={32} style={{ color: 'var(--color-text-faint)' }} />}
      </div>
      <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--color-text-label)' }}>
        {title}
      </h3>
      <p className="text-sm text-center max-w-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
        {description}
      </p>
      {action && (
        <Button onClick={action.onClick} size="sm">
          {action.label}
        </Button>
      )}
    </div>
  );
};

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Something went wrong',
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="p-4 rounded-2xl mb-4" style={{ backgroundColor: 'var(--color-danger-bg)' }}>
        <AlertTriangle size={32} style={{ color: 'var(--color-danger-text)' }} />
      </div>
      <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--color-text-label)' }}>
        Error
      </h3>
      <p className="text-sm text-center max-w-sm mb-6" style={{ color: 'var(--color-text-muted)' }}>
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary" size="sm">
          <RefreshCw size={14} />
          Retry
        </Button>
      )}
    </div>
  );
};
