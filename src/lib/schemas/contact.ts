import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome (mínimo 2 caracteres).')
    .max(100, 'O nome deve ter no máximo 100 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Informe um e-mail válido.')
    .max(160, 'O e-mail deve ter no máximo 160 caracteres.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Informe um assunto (mínimo 3 caracteres).')
    .max(140, 'O assunto deve ter no máximo 140 caracteres.'),
  company: z.string().trim().max(100).optional().default(''),
  timeline: z.string().trim().max(100).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Escreva uma mensagem com pelo menos 10 caracteres.')
    .max(2000, 'A mensagem deve ter no máximo 2000 caracteres.'),
  website: z.string().max(200).optional().default(''),
});

export type ContactFormInput = z.infer<typeof contactSchema>;

export type ContactFieldName = keyof ContactFormInput;

export type ContactFieldErrors = Partial<Record<ContactFieldName, string[]>>;

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  company: string;
  timeline: string;
  message: string;
}

export interface ContactActionState {
  status: 'idle' | 'success' | 'error';
  code?: 'sent' | 'simulated' | 'validation' | 'rate_limited' | 'send_failed';
  message?: string;
  fieldErrors?: ContactFieldErrors;
  values?: ContactFormValues;
}
