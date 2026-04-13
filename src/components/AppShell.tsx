'use client';

import { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { GlossaryModal } from './GlossaryModal';
import { Aurora } from './Aurora';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col">
      <Aurora />
      <Header
        onOpenSidebar={() => setSidebarOpen(true)}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />
      <div className="flex flex-1">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
      <GlossaryModal open={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
