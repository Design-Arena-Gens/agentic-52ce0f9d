"use client";

import { useAppStore, Persona } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

export function Personas() {
  const personas = useAppStore((s) => s.personas);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [brandName, setBrandName] = useState('');
  const [voice, setVoice] = useState('Confident, expert, pragmatic, human.');
  const [values, setValues] = useState('Clarity, Speed, Ethics, Measurable impact');
  const [audience, setAudience] = useState('Startup founders, marketing leads');

  function add() {
    if (!brandName.trim()) return;
    const p: Persona = { id: uid('persona'), brandName, voice, values, audience };
    upsert('personas', p);
    setBrandName('');
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid gap-3">
        <div className="grid md:grid-cols-2 gap-3">
          <input className="input" placeholder="Brand name" value={brandName} onChange={e=>setBrandName(e.target.value)} />
          <input className="input" placeholder="Audience" value={audience} onChange={e=>setAudience(e.target.value)} />
        </div>
        <textarea className="input min-h-[80px]" placeholder="Voice" value={voice} onChange={e=>setVoice(e.target.value)} />
        <textarea className="input min-h-[80px]" placeholder="Values" value={values} onChange={e=>setValues(e.target.value)} />
        <button className="button-primary" onClick={add}>Add Persona Kit</button>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {personas.map(p => (
          <div key={p.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{p.brandName}</div>
              <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('personas', p.id)}>Delete</button>
            </div>
            <div className="mt-2 text-sm">
              <div className="text-white/60">Audience</div>
              <div>{p.audience}</div>
            </div>
            <div className="mt-2 text-sm">
              <div className="text-white/60">Voice</div>
              <div className="whitespace-pre-wrap">{p.voice}</div>
            </div>
            <div className="mt-2 text-sm">
              <div className="text-white/60">Values</div>
              <div className="whitespace-pre-wrap">{p.values}</div>
            </div>
            <div className="mt-3 p-3 rounded-lg bg-white/5 text-sm">
              <div className="font-medium">Brand Voice Cheat Sheet</div>
              <ul className="list-disc pl-5 mt-1">
                <li>Do: Be {p.voice.toLowerCase()}</li>
                <li>Don?t: Use jargon or hype</li>
                <li>Tone: {p.audience}</li>
              </ul>
            </div>
          </div>
        ))}
        {personas.length===0 && <div className="text-sm text-white/60">No persona kits yet.</div>}
      </div>
    </div>
  );
}
