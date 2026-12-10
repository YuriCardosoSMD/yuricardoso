'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { PortfolioAssistant } from '@/components/ai/portfolio-assistant';
import { CommandPalette } from '@/components/command-palette';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export function AppShell({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <div className="flex-1">{children}</div>
      <Footer />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <PortfolioAssistant />
    </div>
  );
}
