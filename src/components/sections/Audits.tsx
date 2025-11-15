"use client";

import { useAppStore } from '@/lib/store';

function scoreToGrade(score: number) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

export function Audits() {
  const audits = useAppStore((s) => s.audits);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  function updateScore(auditId: string, index: number, value: number) {
    const audit = audits.find(a => a.id === auditId);
    if (!audit) return;
    const checklist = [...audit.checklist];
    checklist[index] = { ...checklist[index], score: value };
    upsert('audits', { ...audit, checklist });
  }

  return (
    <div className="grid gap-4">
      {audits.map(a => {
        const total = a.checklist.reduce((acc, item) => acc + item.score, 0);
        const max = a.checklist.length * 10;
        const pct = Math.round((total / max) * 100);
        return (
          <div key={a.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{a.name}</div>
              <div className="badge">{pct}% ? {scoreToGrade(pct)}</div>
            </div>
            <div className="mt-3 grid gap-2">
              {a.checklist.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <div className="text-sm">{item.item}</div>
                  <input type="range" min={0} max={10} value={item.score} onChange={e=>updateScore(a.id, idx, parseInt(e.target.value))} />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-3">
              <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('audits', a.id)}>Delete</button>
            </div>
          </div>
        );
      })}
      {audits.length===0 && <div className="text-sm text-white/60">No audits yet.</div>}
    </div>
  );
}
