"use client";

import { useAppStore, Client } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

const STAGES: Client['stage'][] = ['lead', 'prospect', 'active', 'inactive'];

export function Clients() {
  const clients = useAppStore((s) => s.clients);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState<Client['stage']>('lead');

  function add() {
    if (!name.trim()) return;
    const c: Client = { id: uid('client'), name, email, stage, notes: '' };
    upsert('clients', c);
    setName(''); setEmail(''); setStage('lead');
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <input className="input" placeholder="Client name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <select className="input" value={stage} onChange={e=>setStage(e.target.value as any)}>
          {STAGES.map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
        <button className="button-primary" onClick={add}>Add Client</button>
      </div>

      <div className="card p-4">
        <div className="font-semibold">Clients</div>
        <div className="grid md:grid-cols-2 gap-3 mt-3">
          {clients.map(c => (
            <div key={c.id} className="p-3 rounded-lg bg-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-white/60">{c.email || '?'}</div>
                </div>
                <select className="input text-xs py-1" value={c.stage} onChange={e=>upsert('clients', { ...c, stage: e.target.value })}>
                  {STAGES.map(s=> <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <textarea className="input w-full mt-2 min-h-[80px]" placeholder="Notes" value={c.notes||''} onChange={e=>upsert('clients', { ...c, notes: e.target.value })}/>
              <div className="flex gap-2 mt-2">
                <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('clients', c.id)}>Delete</button>
              </div>
            </div>
          ))}
          {clients.length===0 && <div className="text-sm text-white/60">No clients yet.</div>}
        </div>
      </div>
    </div>
  );
}
