import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AudienceProvider } from '@/features/audience/AudienceProvider';
import { useAudience } from '@/features/audience/audienceContext';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { useLanguage } from '@/i18n/languageContext';

function Probe() {
  const { language, setLanguage } = useLanguage();
  const { audience, setAudience } = useAudience();
  return (
    <>
      <output>{`${language} ${audience}`}</output>
      <button onClick={() => setLanguage('pt-BR')}>pt</button>
      <button onClick={() => setAudience('companies')}>companies</button>
    </>
  );
}

function renderProbe() {
  return render(
    <LanguageProvider>
      <AudienceProvider>
        <Probe />
      </AudienceProvider>
    </LanguageProvider>,
  );
}

describe('preferências vindas da URL', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('aplica ?lang e ?modo, salva e limpa a URL sem perder outros parâmetros', () => {
    window.history.replaceState(null, '', '/projetos?lang=en&modo=freelance&tech=react');
    renderProbe();

    expect(screen.getByRole('status').textContent).toBe('en-US freelance');
    expect(localStorage.getItem('language')).toBe('en-US');
    expect(localStorage.getItem('audience')).toBe('freelance');
    expect(window.location.search).toBe('?tech=react');
  });

  it('não trava os botões depois de abrir um link com parâmetros', () => {
    window.history.replaceState(null, '', '/?lang=en&modo=freelance');
    renderProbe();

    act(() => screen.getByText('pt').click());
    act(() => screen.getByText('companies').click());

    expect(screen.getByRole('status').textContent).toBe('pt-BR companies');
  });
});
