"use client";

import { ComponentType } from 'react';
import { clsx } from 'clsx';

type Section = { id: string; label: string; icon: ComponentType<{ size?: number; className?: string }>; };

export function Sidebar({ sections, active, onChange }: { sections: readonly Section[]; active: string; onChange: (id: string) => void; }) {
  return (
    <div className="card p-3">
      <div className="p-3 rounded-lg bg-gradient-to-br from-white/5 to-transparent">
        <div className="text-sm text-white/60">Command Console</div>
        <div className="text-lg font-semibold">DesignArena</div>
      </div>
      <nav className="mt-3 grid gap-1">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={clsx(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-left card-hover',
              active === s.id ? 'bg-white/10 border-white/10' : 'border-transparent'
            )}
          >
            <s.icon size={18} className="text-accent-500" />
            <span className="text-sm">{s.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
