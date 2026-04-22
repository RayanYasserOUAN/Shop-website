'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

// Mock credentials — in production these would be validated server-side
const MOCK_CREDENTIALS = [
  { email: 'admin@shophub.com', password: 'shophub2026' },
  { email: 'student@umbb.dz', password: 'student123' },
  { email: 'user@shophub.com', password: 'password123' },
];

export default function AuthForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);

    try {
      // Call /api/auth/login (replaces login.php)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Store user info in localStorage for client-side access
        if (typeof window !== 'undefined') {
          localStorage.setItem('shophub_user', JSON.stringify(data.user));
        }
        router.push('/product-catalog');
      } else {
        setError(data.message || 'Incorrect email or password. Please try again.');
        setIsLoading(false);
      }
    } catch {
      setError('Unable to connect. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3"
        >
          <Icon name="ExclamationCircleIcon" size={16} className="text-red-400 flex-shrink-0" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Email field */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Email Address
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Icon name="EnvelopeIcon" size={16} />
          </span>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            autoComplete="email"
            className="form-input pl-9"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Password field */}
      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Password
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Icon name="LockClosedIcon" size={16} />
          </span>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            className="form-input pl-9 pr-10"
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={16} />
          </button>
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full justify-center h-12 text-base disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ borderRadius: '0.75rem' }}
      >
        {isLoading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <Icon name="ArrowRightIcon" size={16} />
          </>
        )}
      </button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-card px-3 text-muted-foreground">
            New to ShopHub?
          </span>
        </div>
      </div>

      {/* Register prompt */}
      <p className="text-center text-sm text-muted-foreground">
        Account required to checkout.{' '}
        <span className="text-primary font-semibold cursor-pointer hover:underline">
          Create account
        </span>
      </p>
    </form>
  );
}