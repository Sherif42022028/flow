'use client';

import { useTheme } from './theme-provider';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full border border-border bg-bg-secondary hover:bg-gold/10 hover:border-gold text-foreground transition-all duration-300 focus:outline-none"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5 text-gold hover:scale-110 transition-transform" />
      ) : (
        <Moon className="h-5 w-5 text-gold hover:scale-110 transition-transform" />
      )}
    </button>
  );
}
