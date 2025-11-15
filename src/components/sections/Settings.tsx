"use client";

import { useAppStore } from '@/lib/store';
import { useState } from 'react';

export function Settings() {
  const settings = useAppStore((s) => s.settings);
  const upsert = useAppStore((s) => s.upsert);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  const [name, setName] = useState(settings.businessProfile?.name || '');
  const [email, setEmail] = useState(settings.businessProfile?.email || '');
  const [website, setWebsite] = useState(settings.businessProfile?.website || '');
  const [openai, setOpenai] = useState(settings.apiKeys?.openai || '');

  function save() {
    upsert('settings' as any, { ...settings, businessProfile: { name, email, website }, apiKeys: { openai } } as any);
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid gap-3">
        <div className="font-semibold">Business Profile</div>
        <div className="grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Business name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Website" value={website} onChange={e=>setWebsite(e.target.value)} />
        </div>
        <div className="font-semibold mt-3">Integrations</div>
        <input className="input" placeholder="OpenAI API Key (stored locally)" value={openai} onChange={e=>setOpenai(e.target.value)} />
        <div className="flex items-center gap-2 mt-3">
          <button className="button-primary" onClick={save}>Save Settings</button>
          <button className="badge" onClick={toggleTheme}>Toggle Theme</button>
        </div>
      </div>
    </div>
  );
}
