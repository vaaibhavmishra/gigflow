import React from 'react';
import { LeadStatus } from '../../types';

interface BadgeProps {
  variant: LeadStatus | 'admin' | 'sales';
  children: React.ReactNode;
}

const statusStyles: Record<string, { bg: string; text: string; border: string }> = {
  [LeadStatus.NEW]: {
    bg: 'var(--color-info-bg)',
    text: 'var(--color-info-text)',
    border: 'var(--color-info-border)',
  },
  [LeadStatus.CONTACTED]: {
    bg: 'var(--color-warning-bg)',
    text: 'var(--color-warning-text)',
    border: 'var(--color-warning-border)',
  },
  [LeadStatus.QUALIFIED]: {
    bg: 'var(--color-success-bg)',
    text: 'var(--color-success-text)',
    border: 'var(--color-success-border)',
  },
  [LeadStatus.LOST]: {
    bg: 'var(--color-danger-bg)',
    text: 'var(--color-danger-text)',
    border: 'var(--color-danger-border)',
  },
  admin: {
    bg: 'var(--color-accent-purple-bg)',
    text: 'var(--color-accent-purple-text)',
    border: 'var(--color-accent-purple-border)',
  },
  sales: {
    bg: 'var(--color-accent-cyan-bg)',
    text: 'var(--color-accent-cyan-text)',
    border: 'var(--color-accent-cyan-border)',
  },
};

export const Badge: React.FC<BadgeProps> = ({ variant, children }) => {
  const styles = statusStyles[variant] || statusStyles[LeadStatus.NEW];

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors duration-200"
      style={{
        backgroundColor: styles.bg,
        color: styles.text,
        borderColor: styles.border,
      }}
    >
      {children}
    </span>
  );
};
