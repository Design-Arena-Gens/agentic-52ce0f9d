"use client";

import { useAppStore } from '@/lib/store';
import { LucidePlus } from 'lucide-react';

export function Topbar() {
  const business = useAppStore((s) => s.settings.businessProfile);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const theme = useAppStore((s) => s.settings.theme);

  return (
    <div className="flex items-center justify-between card p-3">
      <div className="flex items-center gap-3">
        <div>
          <div className="text-sm text-white/60">Welcome back</div>
          <div className="text-lg font-semibold">{business?.name || 'Solo Founder'}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="button-primary"><LucidePlus size={16}/> Quick Add</button>
        <button onClick={toggleTheme} className="px-3 py-2 rounded-lg border border-white/10 hover:bg-white/5">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
    </div>
  );
}
