import crypto from "node:crypto";

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, MemoryBucket>();

/**
 * Hashes an IP address with a daily-rotating or static salt for privacy-preserving rate limiting.
 */
export function hashClientIp(ip: string): string {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 16) || "softzoof-ip-salt";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 24);
}

/**
 * Sliding/fixed window rate limiter.
 * Uses Upstash Redis REST API if configured; falls back to bounded in-memory store.
 */
export async function checkRateLimit(
  key: string,
  limit = 5,
  windowSeconds = 900
): Promise<RateLimitResult> {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const redisKey = `rl:softzoof:${key}`;
      const res = await fetch(`${upstashUrl}/incr/${encodeURIComponent(redisKey)}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { result: number };
        if (data.result === 1) {
          await fetch(`${upstashUrl}/expire/${encodeURIComponent(redisKey)}/${windowSeconds}`, {
            method: "POST",
            headers: { Authorization: `Bearer ${upstashToken}` },
          });
        }
        return {
          allowed: data.result <= limit,
          remaining: Math.max(0, limit - data.result),
          resetAt: Date.now() + windowSeconds * 1000,
        };
      }
    } catch {
      // Fall through to in-memory limiter if Upstash is unreachable
    }
  }

  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const existing = memoryStore.get(key);

  if (!existing || existing.resetAt <= now) {
    // Prune stale entries occasionally to keep memory bounded
    if (memoryStore.size > 2000) {
      for (const [k, v] of memoryStore.entries()) {
        if (v.resetAt <= now) memoryStore.delete(k);
      }
    }
    const next: MemoryBucket = { count: 1, resetAt: now + windowMs };
    memoryStore.set(key, next);
    return { allowed: true, remaining: limit - 1, resetAt: next.resetAt };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

/**
 * Validates bot-protection signals: honeypot field, minimum human fill time, and optional Turnstile token.
 */
export async function verifyBotProtection(params: {
  honeypot?: string;
  formStartedAt?: number;
  turnstileToken?: string;
  remoteIp?: string;
}): Promise<{ ok: boolean; reason?: string }> {
  if (params.honeypot && params.honeypot.trim().length > 0) {
    return { ok: false, reason: "Bot submission detected." };
  }

  if (typeof params.formStartedAt === "number") {
    const elapsedMs = Date.now() - params.formStartedAt;
    if (elapsedMs < 1500) {
      return { ok: false, reason: "Form submitted too quickly. Please try again." };
    }
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!params.turnstileToken) {
      return { ok: false, reason: "Verification challenge missing." };
    }
    try {
      const body = new URLSearchParams({
        secret: turnstileSecret,
        response: params.turnstileToken,
      });
      if (params.remoteIp) body.set("remoteip", params.remoteIp);

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        { method: "POST", body }
      );
      const outcome = (await verifyRes.json()) as { success: boolean };
      if (!outcome.success) {
        return { ok: false, reason: "Bot verification failed." };
      }
    } catch {
      return { ok: false, reason: "Could not verify bot challenge." };
    }
  }

  return { ok: true };
}
