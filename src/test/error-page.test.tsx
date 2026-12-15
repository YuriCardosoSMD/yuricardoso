import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';
import { LanguageProvider } from '@/i18n/LanguageProvider';

describe('página de erro de rota', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('mostra a mensagem traduzida e permite tentar de novo', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const retry = vi.fn();

    render(
      <LanguageProvider>
        <ErrorPage error={new Error('boom')} retry={retry} />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Recarregar página' }));

    expect(screen.getByRole('heading').textContent).toBe('Algo deu errado');
    expect(retry).toHaveBeenCalledOnce();
  });
});
