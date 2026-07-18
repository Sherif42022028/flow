'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, ShieldAlert, KeyRound, Mail, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      // Successful login
      router.push('/admin/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto px-4 py-24 flex-grow flex flex-col justify-center">
      <div className="bg-bg-secondary p-8 border border-border/80 rounded-lg shadow-2xl relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-gold/10 rounded-full blur-xl pointer-events-none"></div>
        
        {/* Brand logo header */}
        <div className="text-center mb-8 space-y-2">
          <img src="/logo.png" alt="FLOW Logo" className="h-8 w-auto mx-auto animate-pulse" />
          <h2 className="text-2xl font-extrabold uppercase tracking-widest">
            FLOW <span className="text-gold">Admin</span>
          </h2>
          <p className="text-xs text-text-secondary uppercase tracking-wider">
            Secure Control Panel
          </p>
        </div>

        {/* Error panel */}
        {error && (
          <div className="mb-6 p-3 rounded bg-red-500/10 border border-red-500/20 text-xs text-red-500 font-semibold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@brand.com"
                className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 pl-10 pr-4 text-xs focus:outline-none text-foreground transition-colors duration-300"
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-text-secondary tracking-wider block">
              Security Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-background border border-border focus:border-gold rounded-md py-2.5 pl-10 pr-4 text-xs focus:outline-none text-foreground transition-colors duration-300"
              />
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gold text-black font-bold uppercase tracking-widest text-xs rounded-md hover:bg-gold-hover transition-colors shadow-lg hover:shadow-gold/15 mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              'Enter Panel'
            )}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-[10px] uppercase font-bold text-text-secondary hover:text-gold transition-colors"
          >
            ← Return to storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
