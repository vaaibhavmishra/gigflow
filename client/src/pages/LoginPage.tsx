import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Left side — branding */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{
          background: `linear-gradient(to bottom right, var(--color-hero-start), var(--color-hero-mid), var(--color-hero-end))`,
        }}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgOHYtMmgydjJoLTJ6bTIgMGgtMnYtMmgydjJ6bTItNmgydjJoLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
              <Zap size={32} className="text-white" />
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">GigFlow</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Manage your leads<br />
            <span style={{ color: 'var(--color-hero-text-secondary)' }}>like a pro.</span>
          </h2>
          <p className="text-lg max-w-md" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.8 }}>
            Track, filter, and convert your leads with our powerful dashboard. Built for modern sales teams.
          </p>

          {/* Floating cards decoration */}
          <div className="mt-12 space-y-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-xs border border-white/10">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-emerald-400/20 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">New Lead Added</p>
                  <p className="text-xs" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.6 }}>Rahul S. via Instagram</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-xs border border-white/10 ml-8">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <div className="h-2 w-2 rounded-full bg-white/60" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Status Updated</p>
                  <p className="text-xs" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.6 }}>Priya S. → Qualified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div
              className="p-2 rounded-xl shadow-lg"
              style={{
                background: `linear-gradient(to bottom right, var(--color-primary), var(--color-primary-end))`,
              }}
            >
              <Zap size={20} style={{ color: 'var(--color-text-on-primary)' }} />
            </div>
            <span className="text-xl font-bold" style={{ color: 'var(--color-text-heading)' }}>GigFlow</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text-heading)' }}>
              Welcome back
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Sign in to access your dashboard
            </p>
          </div>

          {error && (
            <div
              className="mb-6 p-3 rounded-xl text-sm"
              style={{
                backgroundColor: 'var(--color-danger-bg)',
                border: '1px solid var(--color-danger-border)',
                color: 'var(--color-danger-text)',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={16} />}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={16} />}
              required
            />

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Sign In
            </Button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-primary-text)' }}
            >
              Create one
            </Link>
          </p>

          {/* Demo credentials hint */}
          <div
            className="mt-8 p-4 rounded-xl"
            style={{
              backgroundColor: 'var(--color-bg-elevated)',
              border: '1px solid var(--color-border)',
            }}
          >
            <p className="text-xs font-medium mb-2" style={{ color: 'var(--color-text-muted)' }}>Demo Credentials</p>
            <div className="space-y-1 text-xs" style={{ color: 'var(--color-text-body)' }}>
              <p><span className="font-medium">Admin:</span> admin@gigflow.com / Admin123!</p>
              <p><span className="font-medium">Sales:</span> sales@gigflow.com / Sales123!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
