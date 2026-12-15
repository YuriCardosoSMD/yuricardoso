import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '@/components/sections/contact-form';
import { LanguageProvider } from '@/i18n/LanguageProvider';

vi.mock('@/actions/contact', () => ({
  submitContactAction: vi.fn(async () => ({
    status: 'error',
    code: 'validation',
    fieldErrors: { email: ['E-mail inválido'], message: ['Mensagem curta'] },
  })),
}));

describe('ContactForm', () => {
  afterEach(cleanup);

  it('leva o foco ao primeiro campo inválido e declara autocomplete', async () => {
    const { container } = render(
      <LanguageProvider>
        <ContactForm />
      </LanguageProvider>,
    );

    await act(async () => {
      fireEvent.submit(container.querySelector('form')!);
    });

    await waitFor(() => expect(document.activeElement?.id).toBe('contact-email'));
    expect(screen.getByLabelText('E-mail *').getAttribute('autocomplete')).toBe('email');
    expect(container.querySelector('#contact-name')?.getAttribute('autocomplete')).toBe('name');
    expect(container.querySelector('#contact-company')?.getAttribute('autocomplete')).toBe(
      'organization',
    );
  });
});
