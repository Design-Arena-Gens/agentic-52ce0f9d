"use client";

import { useAppStore, SubscriptionTier } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

export function Subscriptions() {
  const tiers = useAppStore((s) => s.subscriptions);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [name, setName] = useState('');
  const [price, setPrice] = useState(49);
  const [feature, setFeature] = useState('');
  const [features, setFeatures] = useState<string[]>([]);

  function addTier() {
    if (!name.trim()) return;
    const t: SubscriptionTier = { id: uid('tier'), name, pricePerMonth: price, features };
    upsert('subscriptions', t);
    setName(''); setPrice(49); setFeatures([]);
  }

  function addFeature() {
    if (!feature.trim()) return;
    setFeatures((f) => [feature, ...f]);
    setFeature('');
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid gap-3">
        <div className="grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Tier name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" type="number" min={0} value={price} onChange={e=>setPrice(parseFloat(e.target.value))} placeholder="Price / month" />
          <button className="button-primary" onClick={addTier}>Save Tier</button>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Feature" value={feature} onChange={e=>setFeature(e.target.value)} />
          <button className="badge" onClick={addFeature}>Add Feature</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {features.map((f, i) => (
            <span key={i} className="badge">{f}</span>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-3">
        {tiers.map(t => (
          <div key={t.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-white/60">${t.pricePerMonth}/mo</div>
              </div>
              <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('subscriptions', t.id)}>Delete</button>
            </div>
            <ul className="list-disc pl-5 mt-2 text-sm">
              {t.features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        ))}
        {tiers.length===0 && <div className="text-sm text-white/60">No tiers yet.</div>}
      </div>
    </div>
  );
}
