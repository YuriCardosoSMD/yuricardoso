'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, type ReactNode } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { AssistantLauncher } from '@/components/ai/assistant-launcher';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

const loadAssistant = () => import('@/components/ai/portfolio-assistant');
const PortfolioAssistant = dynamic(() => loadAssistant().then((mod) => mod.PortfolioAssistant), {
  ssr: false,
});
const CommandPalette = dynamic(
  () => import('@/components/command-palette').then((mod) => mod.CommandPalette),
  { ssr: false },
);

export function AppShell({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const { open: assistantOpen } = useAssistant();
  const [commandLoaded, setCommandLoaded] = useState(false);
  const [assistantLoaded, setAssistantLoaded] = useState(false);

  // Cada painel é baixado na primeira abertura e continua montado (mantém o histórico do chat).
  if (commandOpen && !commandLoaded) setCommandLoaded(true);
  if (assistantOpen && !assistantLoaded) setAssistantLoaded(true);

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
      {commandLoaded && <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />}
      <AssistantLauncher onIntent={() => void loadAssistant()} />
      {assistantLoaded && <PortfolioAssistant />}
    </div>
  );
}
