import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium"
            style={{ color: 'var(--color-text-label)' }}
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-faint)' }}>
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`
              w-full rounded-xl border
              px-4 py-2.5 text-sm
              transition-all duration-200
              focus:outline-none focus:ring-2
              disabled:opacity-50 disabled:cursor-not-allowed
              ${icon ? 'pl-10' : ''}
              ${className}
            `}
            style={{
              backgroundColor: 'var(--color-bg-input)',
              color: 'var(--color-text-heading)',
              borderColor: error ? 'var(--color-danger)' : 'var(--color-border)',
              // @ts-expect-error CSS custom properties
              '--tw-ring-color': error ? 'var(--color-danger-shadow)' : 'var(--color-primary-ring)',
              '--placeholder-color': 'var(--color-text-faint)',
            }}
            {...props}
          />
        </div>
        {error && (
          <p className="text-xs mt-1" style={{ color: 'var(--color-danger-text)' }}>{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
