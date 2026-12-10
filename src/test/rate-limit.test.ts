import { describe, expect, it } from 'vitest';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';

describe('createRateLimiter', () => {
  it('permite até maxRequests dentro da janela e bloqueia excessos', () => {
    const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 2 });

    const first = limiter.check('127.0.0.1', 1000);
    const second = limiter.check('127.0.0.1', 2000);
    const third = limiter.check('127.0.0.1', 3000);

    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);

    // Após expirar a janela, libera novamente
    const afterWindow = limiter.check('127.0.0.1', 62_000);
    expect(afterWindow.allowed).toBe(true);
  });

  it('extrai IP corretamente de x-forwarded-for e x-real-ip', () => {
    const h1 = new Headers({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' });
    expect(getClientIp(h1)).toBe('203.0.113.10');

    const h2 = new Headers({ 'x-real-ip': '198.51.100.5' });
    expect(getClientIp(h2)).toBe('198.51.100.5');

    const h3 = new Headers();
    expect(getClientIp(h3)).toBe('local');
  });
});
