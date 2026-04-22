import React from 'react';
import AuthForm from './components/AuthForm';
import AppLogo from '@/components/ui/AppLogo';

export default function AuthenticationPage() {
  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Atmospheric background blobs */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] blob-primary opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] blob-accent opacity-50 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-[40%] right-[20%] w-[250px] h-[250px] blob-primary opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Auth card */}
      <div className="relative z-10 w-full max-w-md animate-fade-in-up">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3 mb-3">
            <AppLogo size={44} />
            <span className="text-2xl font-extrabold tracking-tight text-foreground">
              ShopHub
            </span>
          </div>
          <p className="text-muted-foreground text-sm text-center">
            Sign in to your account to start shopping
          </p>
        </div>

        {/* Glass form card */}
        <div className="glass-card rounded-2xl p-8">
          <h1 className="text-xl font-bold text-foreground mb-6 text-center">
            Welcome back
          </h1>
          <AuthForm />
        </div>

        {/* Demo credentials helper */}
        <div className="mt-4 glass-card rounded-xl px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground">
            Demo credentials:{' '}
            <span className="text-accent font-semibold">admin@shophub.com</span>
            {' / '}
            <span className="text-accent font-semibold">shophub2026</span>
          </p>
        </div>
      </div>
    </main>
  );
}