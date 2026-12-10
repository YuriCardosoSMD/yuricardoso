'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import {
  AlertCircle,
  Bot,
  Loader2,
  Send,
  Sparkles,
  Square,
  Trash2,
  User,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

const SUGGESTED_QUESTIONS = {
  'pt-BR': [
    'Quais projetos Full Stack você já construiu?',
    'Qual sua stack principal?',
    'Me passe um resumo do seu perfil para recrutadores',
    'Quais são suas experiências profissionais e formação?',
  ],
  'en-US': [
    'What Full Stack projects have you built?',
    'What is your main tech stack?',
    'Give me a recruiter-ready summary of your profile',
    'What are your work experiences and education?',
  ],
} as const;

function parseErrorMessage(error: Error | undefined, isEn: boolean): string | null {
  if (!error) return null;
  const raw = error.message?.trim();
  if (!raw) {
    return isEn ? 'Unable to reach the assistant right now.' : 'Não foi possível consultar o assistente agora.';
  }
  try {
    const parsed = JSON.parse(raw) as { error?: unknown };
    if (typeof parsed.error === 'string' && parsed.error.trim().length > 0) {
      return parsed.error;
    }
  } catch {
    // Plain text message
  }
  return raw;
}

export function PortfolioAssistant() {
  const { open, setOpen, openAssistant } = useAssistant();
  const { language } = useLanguage();
  const isEn = language === 'en-US';
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: '/api/chat' }),
    [],
  );

  const { messages, sendMessage, setMessages, status, error, stop, clearError } = useChat({
    transport,
  });

  const isStreaming = status === 'submitted' || status === 'streaming';
  const errorText = parseErrorMessage(error, isEn);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    clearError();
    void sendMessage({ text: trimmed });
    setInput('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSend(input);
  };

  const suggestions = SUGGESTED_QUESTIONS[language];

  return (
    <>
      <button
        type="button"
        onClick={openAssistant}
        aria-label={isEn ? 'Open AI Portfolio Assistant' : 'Abrir Assistente de IA do Portfólio'}
        className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-raised px-4 py-2.5 text-xs font-semibold text-ink shadow-lg transition-all hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Sparkles size={15} className="text-accent" aria-hidden="true" />
        <span>{isEn ? 'Ask AI' : 'Assistente IA'}</span>
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex h-full w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b border-line px-5 py-4 pr-14">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Bot size={16} aria-hidden="true" />
                </span>
                <div>
                  <SheetTitle className="text-base">
                    {isEn ? 'Portfolio Assistant' : 'Assistente do Portfólio'}
                  </SheetTitle>
                  <SheetDescription className="text-xs">
                    {isEn
                      ? 'Answers grounded on Yuri’s real projects & CV'
                      : 'Respostas baseadas nos projetos e currículo reais'}
                  </SheetDescription>
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    stop();
                    clearError();
                    setMessages([]);
                  }}
                  aria-label={isEn ? 'Clear conversation' : 'Limpar conversa'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </SheetHeader>

          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="space-y-4 py-2">
                <p className="text-sm leading-relaxed text-muted">
                  {isEn
                    ? 'Hi! Ask me anything about Yuri Cardoso’s projects, tech stack, experience, or availability.'
                    : 'Olá! Pergunte sobre os projetos, stack técnica, experiências profissionais, formação ou disponibilidade de Yuri Cardoso.'}
                </p>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {isEn ? 'Suggested questions' : 'Perguntas sugeridas'}
                  </p>
                  <div className="grid gap-2">
                    {suggestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => handleSend(question)}
                        className="cursor-pointer rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-canvas hover:text-accent"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const isUser = message.role === 'user';
                const textContent = message.parts
                  .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
                  .map((part) => part.text)
                  .join('');

                if (!textContent) return null;

                return (
                  <div
                    key={message.id}
                    className={cn(
                      'flex items-start gap-2.5',
                      isUser ? 'flex-row-reverse' : 'flex-row',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border',
                        isUser
                          ? 'border-accent/30 bg-accent text-accent-ink'
                          : 'border-line bg-surface text-accent',
                      )}
                      aria-hidden="true"
                    >
                      {isUser ? <User size={13} /> : <Bot size={13} />}
                    </span>
                    <div
                      className={cn(
                        'max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        isUser
                          ? 'bg-accent text-accent-ink'
                          : 'border border-line bg-surface text-ink',
                      )}
                    >
                      {textContent}
                    </div>
                  </div>
                );
              })
            )}

            {isStreaming && (
              <div className="flex items-center gap-2 text-xs text-muted">
                <Loader2 size={14} className="animate-spin text-accent" aria-hidden="true" />
                <span>{isEn ? 'Generating response...' : 'Gerando resposta...'}</span>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errorText}</span>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface px-4 py-3"
          >
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isEn ? 'Ask about projects, stack, CV...' : 'Pergunte sobre projetos, stack, CV...'
              }
              aria-label={isEn ? 'Ask the AI assistant' : 'Perguntar ao assistente de IA'}
              disabled={isStreaming}
              maxLength={2000}
              className="flex-1"
            />
            {isStreaming ? (
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => stop()}
                aria-label={isEn ? 'Stop response' : 'Parar resposta'}
              >
                <Square size={14} aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim()}
                aria-label={isEn ? 'Send question' : 'Enviar pergunta'}
              >
                <Send size={15} aria-hidden="true" />
              </Button>
            )}
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
