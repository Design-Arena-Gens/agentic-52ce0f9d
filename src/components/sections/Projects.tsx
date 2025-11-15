"use client";

import { useAppStore, Task } from '@/lib/store';
import { uid } from '@/lib/id';
import { useState } from 'react';

const STATUSES: Task['status'][] = ['backlog', 'in_progress', 'review', 'done'];

export function Projects() {
  const tasks = useAppStore((s) => s.tasks);
  const addTask = useAppStore((s) => s.addTask);
  const updateTask = useAppStore((s) => s.updateTask);
  const deleteTask = useAppStore((s) => s.deleteTask);

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  function create() {
    if (!title.trim()) return;
    const t: Task = { id: uid('task'), title, description: desc, status: 'backlog' };
    addTask(t);
    setTitle('');
    setDesc('');
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4">
        <div className="grid md:grid-cols-3 gap-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" className="input" />
          <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description (optional)" className="input" />
          <button onClick={create} className="button-primary">Add Task</button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {STATUSES.map((s) => (
          <div key={s} className="card p-3">
            <div className="font-semibold capitalize mb-2">{s.replace('_', ' ')}</div>
            <div className="grid gap-2">
              {tasks.filter((t) => t.status === s).map((t) => (
                <div key={t.id} className="p-3 rounded-lg bg-white/5">
                  <div className="font-medium text-sm">{t.title}</div>
                  {t.description && <div className="text-xs text-white/60 mt-1">{t.description}</div>}
                  <div className="flex items-center gap-2 mt-2">
                    <select
                      value={t.status}
                      onChange={(e) => updateTask({ ...t, status: e.target.value as Task['status'] })}
                      className="input text-xs py-1"
                    >
                      {STATUSES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <button onClick={() => deleteTask(t.id)} className="px-2 py-1 text-xs rounded bg-red-500/20 border border-red-500/30">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
