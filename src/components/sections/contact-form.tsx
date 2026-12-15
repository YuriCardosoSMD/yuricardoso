'use client';

import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useActionState, useEffect, useRef, useState } from 'react';
import { submitContactAction } from '@/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/i18n/languageContext';
import type { ContactActionState, ContactFieldName } from '@/lib/schemas/contact';

const initialState: ContactActionState = {
  status: 'idle',
};

function FieldError({
  id,
  errors,
}: {
  id: string;
  errors?: string[];
}) {
  if (!errors || errors.length === 0) return null;
  return (
    <p id={id} role="alert" className="text-xs font-medium text-destructive">
      {errors[0]}
    </p>
  );
}

export function ContactForm() {
  const { language, t } = useLanguage();
  const [state, formAction, isPending] = useActionState(submitContactAction, initialState);
  const [formKey, setFormKey] = useState(0);

  const isEn = language === 'en-US';
  const formRef = useRef<HTMLFormElement>(null);

  // Após um envio inválido, o foco vai para o primeiro campo com erro.
  useEffect(() => {
    if (state.fieldErrors) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  const getFieldError = (field: ContactFieldName) => state.fieldErrors?.[field];

  const statusBannerMessage = (() => {
    if (state.status === 'idle') return null;

    if (state.code === 'sent') {
      return isEn
        ? 'Message sent successfully! I will get back to you soon.'
        : 'Mensagem enviada com sucesso! Responderei em breve.';
    }

    if (state.code === 'simulated') {
      return isEn
        ? 'Message validated in local mode (RESEND_API_KEY is not configured — simulated server send).'
        : 'Mensagem validada em modo local (RESEND_API_KEY não configurada — envio simulado no servidor).';
    }

    if (state.code === 'rate_limited') {
      return isEn
        ? 'Too many attempts in a short time. Please wait a few minutes and try again.'
        : 'Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.';
    }

    if (state.code === 'validation') {
      return isEn
        ? 'Please review the highlighted fields before submitting.'
        : 'Verifique os campos destacados antes de enviar.';
    }

    if (state.code === 'send_failed') {
      return isEn
        ? 'Could not send your message right now. Please try again or use direct email.'
        : 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.';
    }

    return state.message ?? null;
  })();

  const defaultValues = state.values;

  return (
    <form
      ref={formRef}
      key={state.status === 'success' ? `reset-${formKey}` : 'active'}
      action={formAction}
      onSubmit={() => {
        if (state.status === 'success') {
          setFormKey((k) => k + 1);
        }
      }}
      noValidate
      className="mt-6 space-y-4"
    >
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">{t('contact.form.name')} *</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            type="text"
            required
            defaultValue={defaultValues?.name ?? ''}
            placeholder={t('contact.form.namePlaceholder')}
            aria-invalid={Boolean(getFieldError('name'))}
            aria-describedby={getFieldError('name') ? 'contact-name-error' : undefined}
          />
          <FieldError id="contact-name-error" errors={getFieldError('name')} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email">E-mail *</Label>
          <Input
            id="contact-email"
            name="email"
            autoComplete="email"
            type="email"
            required
            defaultValue={defaultValues?.email ?? ''}
            placeholder={isEn ? 'you@company.com' : 'voce@empresa.com'}
            aria-invalid={Boolean(getFieldError('email'))}
            aria-describedby={getFieldError('email') ? 'contact-email-error' : undefined}
          />
          <FieldError id="contact-email-error" errors={getFieldError('email')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-subject">{isEn ? 'Subject' : 'Assunto'} *</Label>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            required
            defaultValue={defaultValues?.subject ?? ''}
            placeholder={
              isEn
                ? 'e.g. Full-stack role or web project'
                : 'Ex.: Vaga Full Stack ou projeto web'
            }
            aria-invalid={Boolean(getFieldError('subject'))}
            aria-describedby={getFieldError('subject') ? 'contact-subject-error' : undefined}
          />
          <FieldError id="contact-subject-error" errors={getFieldError('subject')} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-company">{t('contact.form.company')}</Label>
          <Input
            id="contact-company"
            name="company"
            autoComplete="organization"
            type="text"
            defaultValue={defaultValues?.company ?? ''}
            placeholder={t('contact.form.companyPlaceholder')}
            aria-invalid={Boolean(getFieldError('company'))}
            aria-describedby={getFieldError('company') ? 'contact-company-error' : undefined}
          />
          <FieldError id="contact-company-error" errors={getFieldError('company')} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-timeline">{t('contact.form.timeline')}</Label>
        <Input
          id="contact-timeline"
          name="timeline"
          type="text"
          defaultValue={defaultValues?.timeline ?? ''}
          placeholder={t('contact.form.timelinePlaceholder')}
          aria-invalid={Boolean(getFieldError('timeline'))}
          aria-describedby={getFieldError('timeline') ? 'contact-timeline-error' : undefined}
        />
        <FieldError id="contact-timeline-error" errors={getFieldError('timeline')} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">{t('contact.form.message')} *</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          defaultValue={defaultValues?.message ?? ''}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={Boolean(getFieldError('message'))}
          aria-describedby={getFieldError('message') ? 'contact-message-error' : undefined}
        />
        <FieldError id="contact-message-error" errors={getFieldError('message')} />
      </div>

      {statusBannerMessage && (
        <div
          role={state.status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={
            state.status === 'success'
              ? 'flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-xs font-medium text-accent'
              : 'flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive'
          }
        >
          {state.status === 'success' ? (
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <span>{statusBannerMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              <span>{isEn ? 'Sending...' : 'Enviando...'}</span>
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              <span>{isEn ? 'Send message' : 'Enviar mensagem'}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
