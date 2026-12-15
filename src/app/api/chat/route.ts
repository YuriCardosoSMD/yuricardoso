
import { google } from '@ai-sdk/google';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { PORTFOLIO_SYSTEM_PROMPT } from '@/data/ai-context';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';

export const maxDuration = 30;

const chatLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 20,
});

const textPartSchema = z.object({
  type: z.literal('text'),
  text: z.string().min(1).max(2000),
});

const genericPartSchema = z
  .object({
    type: z.string(),
    text: z.string().max(2000).optional(),
  })
  .passthrough();

const uiMessageSchema = z.object({
  id: z.string().max(128).optional(),
  // Apenas 'user' e 'assistant': impede injeção de instruções de sistema pelo navegador.
  role: z.enum(['user', 'assistant']),
  parts: z.array(z.union([textPartSchema, genericPartSchema])).min(1).max(20),
});

const chatRequestSchema = z.object({
  messages: z.array(uiMessageSchema).min(1).max(20),
});

export async function POST(req: Request): Promise<Response> {
  const ip = getClientIp(req.headers);
  const rate = chatLimiter.check(ip);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          'Limite temporário de perguntas atingido. Aguarde alguns minutos e tente novamente.',
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição JSON inválido.' }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Formato ou limite de mensagens inválido.' },
      { status: 400 },
    );
  }

  const totalChars = parsed.data.messages.reduce((sum, msg) => {
    const msgChars = msg.parts.reduce(
      (partSum, part) => partSum + (typeof part.text === 'string' ? part.text.length : 0),
      0,
    );
    return sum + msgChars;
  }, 0);

  if (totalChars > 12000) {
    return NextResponse.json(
      { error: 'Conversa muito longa. Limpe o histórico para continuar.' },
      { status: 400 },
    );
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim()) {
    return NextResponse.json(
      {
        error:
          'Assistente de IA indisponível no momento: GOOGLE_GENERATIVE_AI_API_KEY não configurada no ambiente.',
      },
      { status: 503 },
    );
  }

  // Mantém somente partes de texto, descartando qualquer outro tipo enviado pelo cliente.
  const sanitizedMessages = parsed.data.messages
    .map(({ role, parts }) => ({
      role,
      parts: parts
        .filter((part) => part.type === 'text' && typeof part.text === 'string')
        .map((part) => ({ type: 'text' as const, text: part.text as string })),
    }))
    .filter((msg) => msg.parts.length > 0) as Array<Omit<UIMessage, 'id'>>;

  // O Gemini 3.x responde 400 quando a conversa termina em um turno do modelo.
  if (sanitizedMessages.at(-1)?.role !== 'user') {
    return NextResponse.json({ error: 'Nenhuma mensagem de texto válida.' }, { status: 400 });
  }

  const modelMessages = await convertToModelMessages(sanitizedMessages);

  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    system: PORTFOLIO_SYSTEM_PROMPT,
    messages: modelMessages,
    maxOutputTokens: 600,
    // Tokens de raciocínio contam no limite acima, por isso o nível mínimo é explícito.
    providerOptions: { google: { thinkingConfig: { thinkingLevel: 'minimal' } } },
  });

  return result.toUIMessageStreamResponse();
}

