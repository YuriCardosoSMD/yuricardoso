import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitContactAction } from '@/actions/contact';

vi.mock('next/headers', () => ({ headers: async () => new Headers() }));

function validForm(): FormData {
  const data = new FormData();
  data.set('name', 'Ana Recrutadora');
  data.set('email', 'ana@empresa.com');
  data.set('subject', 'Vaga Full Stack');
  data.set('message', 'Gostaríamos de agendar uma conversa.');
  return data;
}

describe('submitContactAction sem RESEND_API_KEY', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('em produção avisa que falhou, preserva o texto e não registra dados pessoais', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('NODE_ENV', 'production');
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    const state = await submitContactAction({ status: 'idle' }, validForm());

    expect(state.status).toBe('error');
    expect(state.code).toBe('send_failed');
    expect(state.values?.message).toContain('agendar');
    expect(info).not.toHaveBeenCalled();
    expect(JSON.stringify(error.mock.calls)).not.toContain('ana@empresa.com');
  });

  it('fora de produção mantém o envio simulado', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.spyOn(console, 'info').mockImplementation(() => {});

    const state = await submitContactAction({ status: 'idle' }, validForm());

    expect(state.code).toBe('simulated');
  });
});
