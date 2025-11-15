"use client";

import { useAppStore, Invoice, InvoiceItem } from '@/lib/store';
import { uid } from '@/lib/id';
import { useMemo, useState } from 'react';

export function Invoices() {
  const invoices = useAppStore((s) => s.invoices);
  const clients = useAppStore((s) => s.clients);
  const upsert = useAppStore((s) => s.upsert);
  const remove = useAppStore((s) => s.remove);

  const [clientId, setClientId] = useState<string>('');
  const [items, setItems] = useState<InvoiceItem[]>([]);

  function addItem() {
    setItems((it) => [{ id: uid('item'), description: '', qty: 1, rate: 100 }, ...it]);
  }

  function saveInvoice() {
    const inv: Invoice = { id: uid('inv'), clientId, date: new Date().toISOString().slice(0,10), items, status: 'draft' };
    upsert('invoices', inv);
    setItems([]);
  }

  const total = useMemo(() => items.reduce((acc, it) => acc + it.qty * it.rate, 0), [items]);

  return (
    <div className="grid gap-4">
      <div className="card p-4">
        <div className="font-semibold">New Invoice</div>
        <div className="grid md:grid-cols-3 gap-3 mt-2">
          <select className="input" value={clientId} onChange={e=>setClientId(e.target.value)}>
            <option value="">Select client</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button className="badge" onClick={addItem}>Add Line Item</button>
          <button className="button-primary" onClick={saveInvoice}>Save Invoice</button>
        </div>
        <div className="mt-3 grid gap-2">
          {items.map((it, idx) => (
            <div key={it.id} className="grid md:grid-cols-4 gap-2 items-center">
              <input className="input md:col-span-2" placeholder="Description" value={it.description} onChange={e=>setItems(edit(items, idx, { description: e.target.value }))} />
              <input className="input" type="number" min={1} value={it.qty} onChange={e=>setItems(edit(items, idx, { qty: parseFloat(e.target.value) }))} />
              <input className="input" type="number" min={0} value={it.rate} onChange={e=>setItems(edit(items, idx, { rate: parseFloat(e.target.value) }))} />
            </div>
          ))}
          {items.length===0 && <div className="text-sm text-white/60">No items yet.</div>}
        </div>
        <div className="mt-3 text-right font-semibold">Total: ${total.toFixed(2)}</div>
        <button onClick={() => window.print()} className="badge mt-2">Print / Save PDF</button>
      </div>

      <div className="card p-4">
        <div className="font-semibold">Invoices</div>
        <div className="grid md:grid-cols-2 gap-3 mt-2">
          {invoices.map(inv => (
            <div key={inv.id} className="p-3 rounded-lg bg-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{clients.find(c=>c.id===inv.clientId)?.name || 'No client'}</div>
                  <div className="text-xs text-white/60">{inv.date}</div>
                </div>
                <div className="badge">{inv.status}</div>
              </div>
              <ul className="mt-2 text-sm">
                {inv.items.map(it => (
                  <li key={it.id} className="flex justify-between">
                    <span>{it.description || '?'}</span>
                    <span>${(it.qty*it.rate).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 font-semibold text-right">${inv.items.reduce((a,b)=>a+b.qty*b.rate,0).toFixed(2)}</div>
              <div className="flex gap-2 mt-2">
                <button className="badge" onClick={()=>upsert('invoices', { ...inv, status: inv.status==='paid'? 'draft':'paid' })}>{inv.status==='paid'? 'Mark Draft':'Mark Paid'}</button>
                <button className="badge bg-red-500/20 border border-red-500/30" onClick={()=>remove('invoices', inv.id)}>Delete</button>
              </div>
            </div>
          ))}
          {invoices.length===0 && <div className="text-sm text-white/60">No invoices yet.</div>}
        </div>
      </div>
    </div>
  );
}

function edit<T>(arr: T[], idx: number, patch: Partial<T>): T[] {
  const copy = [...arr];
  copy[idx] = { ...copy[idx], ...patch };
  return copy;
}
