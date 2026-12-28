'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { toggleTheme } from '@/lib/theme';

// The <html> class is the source of truth, so the desktop and mobile toggles stay in sync
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const getIsDark = () => document.documentElement.classList.contains('dark');
const getServerIsDark = () => true;

export const ThemeToggle: React.FC = () => {
  const isDark = useSyncExternalStore(subscribe, getIsDark, getServerIsDark);

  useEffect(() => {
    // Dark is the default unless the visitor chose light
    const stored = localStorage.getItem('bibhav_theme');
    document.documentElement.classList.toggle('dark', stored !== 'light');
  }, []);

  return (
    <button
      onClick={toggleTheme}
      id="theme-toggle-btn"
      aria-label="Toggle Theme"
      className="relative flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-400 hover:border-indigo-400 dark:hover:border-cyan-500/50 transition-all duration-200"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 text-indigo-600 transition-transform duration-300 hover:-rotate-12" />
      )}
    </button>
  );
};
