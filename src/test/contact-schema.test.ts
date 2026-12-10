import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/schemas/contact';

describe('contactSchema', () => {
  it('valida corretamente um payload completo e aplica trim', () => {
    const result = contactSchema.safeParse({
      name: '  Ana Recrutadora  ',
      email: 'ana@empresa.com',
      subject: 'Vaga Full Stack Pleno',
      company: 'Tech Corp',
      timeline: 'Imediato',
      message: 'Olá Yuri, gostaríamos de agendar uma entrevista técnica.',
      website: '',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Ana Recrutadora');
      expect(result.data.email).toBe('ana@empresa.com');
    }
  });

  it('rejeita e-mail inválido, nome curto e mensagem curta com erros por campo', () => {
    const result = contactSchema.safeParse({
      name: 'A',
      email: 'email-invalido',
      subject: 'Oi',
      message: 'Curta',
      website: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.subject).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });
});
