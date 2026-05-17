import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, User, Mail, Lock, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';

const roleOptions = [
  { value: 'sales', label: 'Sales User' },
  { value: 'admin', label: 'Admin' },
];

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('sales');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, password, role);
      navigate('/');
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Registration failed. Please try again.');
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
          background: `linear-gradient(to bottom right, var(--color-hero-mid), var(--color-hero-start), var(--color-hero-end))`,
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
            Start converting<br />
            <span style={{ color: 'var(--color-hero-text-secondary)' }}>leads today.</span>
          </h2>
          <p className="text-lg max-w-md" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.8 }}>
            Create your account and get started with the most intuitive lead management platform.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 max-w-sm">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-bold text-white">500+</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.6 }}>Active Users</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center">
              <p className="text-2xl font-bold text-white">10K+</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-hero-text-secondary)', opacity: 0.6 }}>Leads Managed</p>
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
              Create your account
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Get started with GigFlow in seconds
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
              label="Full Name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User size={16} />}
              required
            />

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
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={16} />}
              required
            />

            <div className="relative">
              <div className="absolute left-3 top-[38px] z-10" style={{ color: 'var(--color-text-faint)' }}>
                <Shield size={16} />
              </div>
              <Select
                label="Role"
                options={roleOptions}
                value={role}
                onChange={(v) => setRole(v)}
                className="pl-10"
              />
            </div>

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Create Account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--color-primary-text)' }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
