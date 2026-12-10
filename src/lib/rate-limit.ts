export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export interface RateLimiter {
  check: (key: string, now?: number) => RateLimitResult;
  reset: () => void;
}

export function createRateLimiter({ windowMs, maxRequests }: RateLimitConfig): RateLimiter {
  const hits = new Map<string, number[]>();

  function pruneExpired(timestamps: number[], windowStart: number): number[] {
    return timestamps.filter((ts) => ts > windowStart);
  }

  return {
    check(key: string, now = Date.now()): RateLimitResult {
      const windowStart = now - windowMs;
      const existing = hits.get(key) ?? [];
      const active = pruneExpired(existing, windowStart);

      if (active.length >= maxRequests) {
        const oldest = active[0] ?? now;
        hits.set(key, active);
        return {
          allowed: false,
          remaining: 0,
          resetAt: oldest + windowMs,
        };
      }

      const updated = [...active, now];
      hits.set(key, updated);

      // Periodic cleanup of stale keys to prevent unbounded memory growth
      if (hits.size > 500) {
        for (const [entryKey, entryTimestamps] of hits.entries()) {
          const valid = pruneExpired(entryTimestamps, windowStart);
          if (valid.length === 0) {
            hits.delete(entryKey);
          } else {
            hits.set(entryKey, valid);
          }
        }
      }

      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - updated.length),
        resetAt: updated[0] + windowMs,
      };
    },
    reset() {
      hits.clear();
    },
  };
}

export function getClientIp(requestHeaders: Headers): string {
  const forwardedFor = requestHeaders.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = requestHeaders.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'local';
}
