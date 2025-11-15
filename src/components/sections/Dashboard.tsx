"use client";

import { useAppStore } from '@/lib/store';
import { LucidePlayCircle, LucideFilePlus2, LucideUserPlus, LucideListTodo } from 'lucide-react';

export function Dashboard() {
  const tasks = useAppStore((s) => s.tasks);
  const clients = useAppStore((s) => s.clients);
  const invoices = useAppStore((s) => s.invoices);

  const kpi = [
    { label: 'Active Clients', value: clients.filter(c => c.stage === 'active').length },
    { label: 'Open Tasks', value: tasks.filter(t => t.status !== 'done').length },
    { label: 'Invoices Due', value: invoices.filter(i => i.status !== 'paid').length },
  ];

  return (
    <div className="grid gap-4">
      <div className="grid md:grid-cols-3 gap-4">
        {kpi.map((k) => (
          <div key={k.label} className="card p-4">
            <div className="text-sm text-white/60">{k.label}</div>
            <div className="text-3xl font-semibold mt-1">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <ActionCard title="New Project" subtitle="Plan next deliverable" icon={<LucideFilePlus2/>} />
        <ActionCard title="New Task" subtitle="Capture immediate work" icon={<LucideListTodo/>} />
        <ActionCard title="New Client" subtitle="Log a lead or customer" icon={<LucideUserPlus/>} />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-2 text-white/80">
          <LucidePlayCircle className="text-accent-500" />
          <h3 className="font-semibold">Today Focus</h3>
        </div>
        <ul className="mt-3 grid gap-2">
          {tasks.filter(t => t.status !== 'done').slice(0,5).map(t => (
            <li key={t.id} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
              <span className="text-sm">{t.title}</span>
              <span className="badge">{t.status}</span>
            </li>
          ))}
          {tasks.length === 0 && (
            <div className="text-sm text-white/60">No tasks yet. Head to Projects to add one.</div>
          )}
        </ul>
      </div>
    </div>
  );
}

function ActionCard({ title, subtitle, icon }: { title: string; subtitle: string; icon: React.ReactNode }) {
  return (
    <button className="card p-4 text-left card-hover">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-accent-600/20 text-accent-500">
          {icon}
        </div>
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-sm text-white/60">{subtitle}</div>
        </div>
      </div>
    </button>
  );
}
