'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, FolderOpen, LogOut, Star } from 'lucide-react';
import { useState } from 'react';

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (res.ok) {
        router.push('/admin/login');
        router.refresh();
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoggingOut(false);
    }
  };

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-bg-secondary border-b border-border py-4 px-6 mb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="FLOW Logo" className="h-5 w-auto" />
          <span className="font-extrabold uppercase tracking-widest text-sm">
            FLOW <span className="text-gold">Admin Console</span>
          </span>
        </div>

        {/* Center: Tabs */}
        <div className="flex items-center gap-1 sm:gap-4 bg-background/50 p-1 rounded-lg border border-border">
          <Link
            href="/admin/dashboard"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/admin/dashboard')
                ? 'bg-gold text-black'
                : 'text-text-secondary hover:text-foreground'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Metrics
          </Link>
          <Link
            href="/admin/orders"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/admin/orders')
                ? 'bg-gold text-black'
                : 'text-text-secondary hover:text-foreground'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Orders
          </Link>
          <Link
            href="/admin/products"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
              isActive('/admin/products')
                ? 'bg-gold text-black'
                : 'text-text-secondary hover:text-foreground'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            Inventory
          </Link>
        </div>

        {/* Right: Logout */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-1.5 px-4 py-2 border border-red-500/20 hover:border-red-500 text-red-500 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-red-500/10 transition-all duration-300 disabled:opacity-50"
        >
          <LogOut className="w-3.5 h-3.5" />
          {loggingOut ? 'Signing Out...' : 'Log Out'}
        </button>
      </div>
    </nav>
  );
}
