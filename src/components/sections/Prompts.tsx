"use client";

import { useAppStore, Prompt } from '@/lib/store';
import { uid } from '@/lib/id';
import { useMemo, useState } from 'react';

function extractVariables(text: string): string[] {
  const set = new Set<string>();
  const re = /\{\{(.*?)\}\}/g;
  let m;
  while ((m = re.exec(text))) set.add(m[1].trim());
  return Array.from(set);
}

function fillTemplate(text: string, vars: Record<string, string>): string {
  return text.replace(/\{\{(.*?)\}\}/g, (_, v) => vars[v.trim()] ?? `{{${v}}}`);
}

export function Prompts() {
  const prompts = useAppStore((s) => s.prompts);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');

  const variables = useMemo(() => extractVariables(content), [content]);
  const [values, setValues] = useState<Record<string,string>>({});

  function add() {
    if (!name.trim() || !content.trim()) return;
    const p: Prompt = { id: uid('prompt'), name, content, category, variables };
    upsert('prompts', p);
    setName(''); setContent('');
  }

  const [selected, setSelected] = useState<Prompt | null>(null);

  return (
    <div className="grid gap-4">
      <div className="card p-4 grid gap-3">
        <div className="grid md:grid-cols-3 gap-3">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Prompt name" className="input"/>
          <input value={category} onChange={e=>setCategory(e.target.value)} placeholder="Category" className="input"/>
          <button onClick={add} className="button-primary">Save Prompt</button>
        </div>
        <textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Prompt content with {{variables}}" className="input min-h-[120px]"/>
        {variables.length>0 && (
          <div className="grid md:grid-cols-3 gap-3">
            {variables.map(v => (
              <input key={v} value={values[v]||''} onChange={e=>setValues({...values,[v]:e.target.value})} className="input" placeholder={`${v} value`}/>
            ))}
          </div>
        )}
        <div className="p-3 rounded-lg bg-white/5">
          <div className="text-xs text-white/60">Preview</div>
          <div className="mt-1 text-sm whitespace-pre-wrap">{fillTemplate(content, values)}</div>
        </div>
      </div>

      <div className="card p-4">
        <div className="font-semibold mb-2">Library</div>
        <div className="grid md:grid-cols-2 gap-3">
          {prompts.map(p => (
            <div key={p.id} className="p-3 rounded-lg bg-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-white/60">{p.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="badge" onClick={()=>setSelected(p)}>Use</button>
                  <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('prompts', p.id)}>Delete</button>
                </div>
              </div>
              <div className="text-xs text-white/70 mt-2 whitespace-pre-wrap">{p.content}</div>
            </div>
          ))}
          {prompts.length===0 && <div className="text-sm text-white/60">No prompts yet.</div>}
        </div>
      </div>

      {selected && <PromptTester prompt={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

function PromptTester({ prompt, onClose }: { prompt: Prompt; onClose: ()=>void }) {
  const [values, setValues] = useState<Record<string,string>>({});
  const [output, setOutput] = useState('');

  function run() {
    const result = prompt.content.replace(/\{\{(.*?)\}\}/g, (_, v) => values[v.trim()] ?? `{{${v}}}`);
    // Simple mock post-processing
    setOutput(result + '\n\n-- Mock Engine Output --');
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Test: {prompt.name}</div>
        <button className="badge" onClick={onClose}>Close</button>
      </div>
      <div className="grid md:grid-cols-3 gap-3 mt-3">
        {prompt.variables?.map(v => (
          <input key={v} className="input" placeholder={`${v} value`} value={values[v]||''} onChange={e=>setValues({...values,[v]:e.target.value})}/>
        ))}
      </div>
      <button onClick={run} className="button-primary mt-3">Run</button>
      <div className="p-3 rounded-lg bg-white/5 mt-3 whitespace-pre-wrap text-sm">{output}</div>
    </div>
  );
}
