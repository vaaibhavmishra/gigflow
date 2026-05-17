import React from 'react';
import { Moon, Sun, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Badge } from '../ui/Badge';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className="sticky top-0 z-30 backdrop-blur-xl"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--color-bg-card) 80%, transparent)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-xl"
              style={{
                background: `linear-gradient(to bottom right, var(--color-primary), var(--color-primary-end))`,
                boxShadow: `0 10px 15px -3px var(--color-primary-shadow)`,
              }}
            >
              <Zap size={20} style={{ color: 'var(--color-text-on-primary)' }} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight" style={{ color: 'var(--color-text-heading)' }}>
                GigFlow
              </h1>
              <p className="text-[10px] -mt-0.5 font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                Dashboard
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl transition-all duration-200 hover:scale-105 hover:opacity-80 cursor-pointer"
              style={{ color: 'var(--color-text-muted)' }}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* User info */}
            {user && (
              <div
                className="flex items-center gap-3 pl-3"
                style={{ borderLeft: '1px solid var(--color-border)' }}
              >
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-label)' }}>
                    {user.name}
                  </p>
                  <Badge variant={user.role}>{user.role}</Badge>
                </div>

                <div
                  className="h-9 w-9 rounded-xl flex items-center justify-center font-semibold text-sm shadow-md"
                  style={{
                    background: `linear-gradient(to bottom right, var(--color-primary), var(--color-primary-end))`,
                    color: 'var(--color-text-on-primary)',
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>

                <button
                  onClick={logout}
                  className="p-2 rounded-xl transition-all duration-200 hover:opacity-80 cursor-pointer"
                  style={{ color: 'var(--color-text-faint)' }}
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
