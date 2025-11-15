"use client";

import { Sidebar } from '@/components/Sidebar';
import { Topbar } from '@/components/Topbar';
import { Dashboard } from '@/components/sections/Dashboard';
import { Projects } from '@/components/sections/Projects';
import { Prompts } from '@/components/sections/Prompts';
import { Engines } from '@/components/sections/Engines';
import { Clients } from '@/components/sections/Clients';
import { Personas } from '@/components/sections/Personas';
import { Audits } from '@/components/sections/Audits';
import { Subscriptions } from '@/components/sections/Subscriptions';
import { Assets } from '@/components/sections/Assets';
import { Invoices } from '@/components/sections/Invoices';
import { Settings } from '@/components/sections/Settings';
import { useState } from 'react';
import { AppProvider } from '@/lib/store';
import { LucideLayoutGrid, LucideKanbanSquare, LucideMessageSquare, LucideCpu, LucideUsers, LucidePalette, LucideClipboardList, LucideLayers, LucideFolder, LucideReceiptText, LucideSettings } from 'lucide-react';

const sections = [
  { id: 'dashboard', label: 'Dashboard', icon: LucideLayoutGrid, component: Dashboard },
  { id: 'projects', label: 'Projects', icon: LucideKanbanSquare, component: Projects },
  { id: 'prompts', label: 'Prompts', icon: LucideMessageSquare, component: Prompts },
  { id: 'engines', label: 'AI Engines', icon: LucideCpu, component: Engines },
  { id: 'clients', label: 'Clients', icon: LucideUsers, component: Clients },
  { id: 'personas', label: 'Brand Kits', icon: LucidePalette, component: Personas },
  { id: 'audits', label: 'Audits', icon: LucideClipboardList, component: Audits },
  { id: 'subscriptions', label: 'Subscriptions', icon: LucideLayers, component: Subscriptions },
  { id: 'assets', label: 'Assets', icon: LucideFolder, component: Assets },
  { id: 'invoices', label: 'Invoices', icon: LucideReceiptText, component: Invoices },
  { id: 'settings', label: 'Settings', icon: LucideSettings, component: Settings },
] as const;

export default function HomePage() {
  const [active, setActive] = useState<string>('dashboard');
  const ActiveComponent = sections.find((s) => s.id === active)?.component ?? Dashboard;

  return (
    <AppProvider>
      <div className="min-h-screen grid grid-cols-12 gap-4 p-4">
        <aside className="col-span-12 md:col-span-2">
          <Sidebar sections={sections} active={active} onChange={setActive} />
        </aside>
        <main className="col-span-12 md:col-span-10">
          <Topbar />
          <div className="mt-4">
            <ActiveComponent />
          </div>
        </main>
      </div>
    </AppProvider>
  );
}
