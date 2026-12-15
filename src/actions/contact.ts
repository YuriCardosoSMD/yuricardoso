'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { profile } from '@/data/profile';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';
import {
  contactSchema,
  type ContactActionState,
  type ContactFormValues,
} from '@/lib/schemas/contact';

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

function readFormField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    name: readFormField(formData, 'name'),
    email: readFormField(formData, 'email'),
    subject: readFormField(formData, 'subject'),
    company: readFormField(formData, 'company'),
    timeline: readFormField(formData, 'timeline'),
    message: readFormField(formData, 'message'),
    website: readFormField(formData, 'website'),
  };

  const values: ContactFormValues = {
    name: raw.name,
    email: raw.email,
    subject: raw.subject,
    company: raw.company,
    timeline: raw.timeline,
    message: raw.message,
  };

  // Silent honeypot protection against bots
  if (raw.website.trim().length > 0) {
    return {
      status: 'success',
      code: 'sent',
      message: 'Mensagem enviada com sucesso.',
    };
  }

  const requestHeaders = await headers();
  const ip = getClientIp(requestHeaders);
  const rate = contactLimiter.check(ip);

  if (!rate.allowed) {
    return {
      status: 'error',
      code: 'rate_limited',
      message: 'Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.',
      values,
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: 'error',
      code: 'validation',
      message: 'Verifique os campos destacados antes de enviar.',
      fieldErrors: parsed.error.flatten().fieldErrors,
      values,
    };
  }

  const { name, email, subject, company, timeline, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (!resendApiKey) {
    // Em produção, fingir sucesso faria a mensagem se perder sem ninguém saber.
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] RESEND_API_KEY ausente em produção: mensagem não enviada.');
      return {
        status: 'error',
        code: 'send_failed',
        message: 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.',
        values,
      };
    }

    console.info('[contact] Simulated send (RESEND_API_KEY missing):', {
      name,
      email,
      subject,
      company: company || null,
      timeline: timeline || null,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    });

    return {
      status: 'success',
      code: 'simulated',
      message:
        'Mensagem validada em modo local (RESEND_API_KEY não configurada — envio simulado no servidor).',
    };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';

  const bodyLines = [
    `Nome: ${name}`,
    `E-mail: ${email}`,
    company ? `Empresa: ${company}` : null,
    timeline ? `Prazo: ${timeline}` : null,
    `Assunto: ${subject}`,
    '',
    message,
  ].filter((line): line is string => line !== null);

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfólio] ${subject}`,
      text: bodyLines.join('\n'),
    });

    if (error) {
      console.error('[contact] Resend error:', error);
      return {
        status: 'error',
        code: 'send_failed',
        message: 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.',
        values,
      };
    }

    return {
      status: 'success',
      code: 'sent',
      message: 'Mensagem enviada com sucesso! Responderei em breve.',
    };
  } catch (err) {
    console.error('[contact] Unexpected send error:', err);
    return {
      status: 'error',
      code: 'send_failed',
      message: 'Erro inesperado ao enviar mensagem. Tente novamente mais tarde.',
      values,
    };
  }
}
