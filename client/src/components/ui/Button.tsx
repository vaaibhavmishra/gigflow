import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-2.5 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: `linear-gradient(to right, var(--color-primary), var(--color-primary-end))`,
      color: 'var(--color-text-on-primary)',
      boxShadow: `0 10px 15px -3px var(--color-primary-shadow)`,
    },
    danger: {
      background: `linear-gradient(to right, var(--color-danger), var(--color-danger-end))`,
      color: 'var(--color-text-on-primary)',
      boxShadow: `0 10px 15px -3px var(--color-danger-shadow)`,
    },
    secondary: {
      backgroundColor: 'var(--color-bg-card)',
      color: 'var(--color-text-label)',
      border: '1px solid var(--color-border)',
    },
    ghost: {
      color: 'var(--color-text-body)',
      backgroundColor: 'transparent',
    },
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-xl
        transition-all duration-200 ease-out cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        active:scale-[0.98]
        ${variant === 'ghost' ? 'hover:opacity-80' : ''}
        ${variant === 'secondary' ? 'shadow-sm hover:opacity-90' : ''}
        ${sizeClasses[size]}
        ${className}
      `}
      style={{
        ...variantStyles[variant],
        // @ts-expect-error CSS custom properties
        '--tw-ring-color': 'var(--color-primary-ring)',
        '--tw-ring-offset-color': 'var(--color-bg-card)',
      }}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
