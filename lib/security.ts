/**
 * Request checks shared by the API routes.
 * They stop cross-site form posts and give a stable client address for limits.
 */

/** Client IP behind the host proxy (Vercel sets these headers itself). */
export function clientIp(req: Request): string {
  const real = req.headers.get("x-real-ip")?.trim();
  if (real) return real.slice(0, 64);

  const vercel = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercel) return vercel.slice(0, 64);

  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded.slice(0, 64);

  return "local";
}

/**
 * A browser always sends the Origin header on a cross-site or same-site fetch.
 * If Origin is present, it must match this site's host. Requests without
 * Origin (server-to-server, curl) pass, because they cannot carry a victim's
 * cookie from a browser.
 */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const host =
      req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
      req.headers.get("host");
    if (!host) return false;
    return originHost === host;
  } catch {
    return false;
  }
}
