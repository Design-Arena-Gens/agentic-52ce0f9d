"use client";

import { useAppStore, Engine } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

async function maybeCallOpenAI(prompt: string, apiKey?: string, model: string = 'gpt-4o-mini', temperature: number = 0.7): Promise<string> {
  if (!apiKey) {
    return `MOCK OUTPUT\n\nPrompt:\n${prompt}\n\n[Set an OpenAI key in Settings to use live completions]`;
  }
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature,
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: prompt },
        ],
      }),
    });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    return data.choices?.[0]?.message?.content || 'No output';
  } catch (e: any) {
    return `Error calling OpenAI: ${e.message}`;
  }
}

export function Engines() {
  const engines = useAppStore((s) => s.engines);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);
  const apiKey = useAppStore((s) => s.settings.apiKeys?.openai);

  const [name, setName] = useState('');
  const [model, setModel] = useState('gpt-4o-mini');
  const [temperature, setTemperature] = useState(0.7);

  const [testPrompt, setTestPrompt] = useState('Write a compelling one-line value proposition for an AI services studio.');
  const [selected, setSelected] = useState<Engine | null>(engines[0] || null);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  function add() {
    if (!name.trim()) return;
    const e: Engine = { id: uid('engine'), name, model, temperature };
    upsert('engines', e);
    setName('');
  }

  async function run() {
    if (!selected) return;
    setLoading(true);
    const out = await maybeCallOpenAI(testPrompt, apiKey, selected.model, selected.temperature);
    setOutput(out);
    setLoading(false);
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid md:grid-cols-4 gap-3">
        <input className="input" placeholder="Engine name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Model" value={model} onChange={e=>setModel(e.target.value)} />
        <input className="input" type="number" step="0.1" min={0} max={2} placeholder="Temperature" value={temperature} onChange={e=>setTemperature(parseFloat(e.target.value))} />
        <button className="button-primary" onClick={add}>Add Engine</button>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between">
          <div className="font-semibold">Engines</div>
        </div>
        <div className="grid md:grid-cols-3 gap-3 mt-3">
          {engines.map(e => (
            <button key={e.id} onClick={()=>setSelected(e)} className={`p-3 rounded-lg text-left ${selected?.id===e.id? 'bg-white/10 border-white/20':'bg-white/5'} border`}>
              <div className="font-medium">{e.name}</div>
              <div className="text-xs text-white/60">{e.model} ? temp {e.temperature}</div>
              <div className="flex gap-2 mt-2">
                <span className="badge">Select</span>
                <span className="badge bg-red-500/20 border border-red-500/30" onClick={(evt)=>{evt.stopPropagation(); remove('engines', e.id)}}>Delete</span>
              </div>
            </button>
          ))}
          {engines.length===0 && <div className="text-sm text-white/60">No engines yet.</div>}
        </div>
      </div>

      <div className="card p-4">
        <div className="font-semibold">Test Bench</div>
        <textarea className="input min-h-[120px] mt-2" value={testPrompt} onChange={e=>setTestPrompt(e.target.value)} />
        <button className="button-primary mt-3" onClick={run} disabled={loading}>{loading? 'Running...':'Run'}</button>
        <div className="p-3 rounded-lg bg-white/5 mt-3 whitespace-pre-wrap text-sm">{output}</div>
      </div>
    </div>
  );
}
