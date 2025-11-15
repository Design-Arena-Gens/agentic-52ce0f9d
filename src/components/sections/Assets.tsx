"use client";

import { useAppStore, Asset } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

export function Assets() {
  const assets = useAppStore((s) => s.assets);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState('link');

  function add() {
    if (!title.trim() || !url.trim()) return;
    const a: Asset = { id: uid('asset'), title, url, type };
    upsert('assets', a);
    setTitle(''); setUrl('');
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="input" placeholder="URL" value={url} onChange={e=>setUrl(e.target.value)} />
        <input className="input" placeholder="Type" value={type} onChange={e=>setType(e.target.value)} />
        <button className="button-primary" onClick={add}>Add Asset</button>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        {assets.map(a => (
          <div key={a.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{a.title}</div>
                <div className="text-xs text-white/60">{a.type}</div>
              </div>
              <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('assets', a.id)}>Delete</button>
            </div>
            <a href={a.url} target="_blank" className="underline text-accent-500 break-all">{a.url}</a>
          </div>
        ))}
        {assets.length===0 && <div className="text-sm text-white/60">No assets yet.</div>}
      </div>
    </div>
  );
}
