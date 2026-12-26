import { ensureSchema, getDb } from "./db";

const buckets = new Map<string, { count: number; reset: number }>();

/**
 * Small in-memory limiter for auth endpoints.
 * Returns false when the key has used all its attempts for the window.
 * Works as a fast first layer; the database limiter below is shared by all
 * server instances and cannot be reset by a cold start.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.reset < now) buckets.delete(k);
    }
  }

  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }

  bucket.count += 1;
  return bucket.count <= limit;
}

/**
 * Shared limiter stored in Postgres. One atomic statement increments the
 * counter, so parallel requests from different server instances cannot
 * bypass it. Returns false when the key has used all its attempts.
 */
export async function rateLimitDb(
  key: string,
  limit: number,
  windowMs: number
): Promise<boolean> {
  await ensureSchema();
  const sql = getDb();

  // Occasional cleanup keeps the table small.
  if (Math.random() < 0.02) {
    try {
      await sql`DELETE FROM rate_limits WHERE reset_at < now() - interval '1 day'`;
    } catch {
      // cleanup must never block a login
    }
  }

  const rows = await sql`
    INSERT INTO rate_limits (key, count, reset_at)
    VALUES (${key}, 1, now() + (${windowMs}::int * interval '1 millisecond'))
    ON CONFLICT (key) DO UPDATE SET
      count = CASE
        WHEN rate_limits.reset_at <= now() THEN 1
        ELSE rate_limits.count + 1
      END,
      reset_at = CASE
        WHEN rate_limits.reset_at <= now()
          THEN now() + (${windowMs}::int * interval '1 millisecond')
        ELSE rate_limits.reset_at
      END
    RETURNING count
  `;
  const count = Number((rows[0] as { count?: number } | undefined)?.count ?? 1);
  return count <= limit;
}

/** Clears a counter after a successful action (for example, a good login). */
export async function rateLimitReset(key: string): Promise<void> {
  try {
    await ensureSchema();
    const sql = getDb();
    await sql`DELETE FROM rate_limits WHERE key = ${key}`;
  } catch {
    // not critical
  }
}
