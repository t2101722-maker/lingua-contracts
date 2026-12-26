const buckets = new Map<string, { count: number; reset: number }>();

/**
 * Small in-memory limiter for auth endpoints.
 * Returns false when the key has used all its attempts for the window.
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
