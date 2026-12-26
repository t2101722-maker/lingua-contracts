import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import {
  appOrigin,
  buildAuthorizeUrl,
  callbackUrl,
  createPkce,
  isOAuthProvider,
  oauthCredentials,
} from "@/lib/oauth";
import { cleanLocale } from "@/lib/validate";
import { clientIp } from "@/lib/security";
import { rateLimitDb } from "@/lib/rateLimit";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ provider: string }> };

/** Starts the OAuth sign-in: creates a one-time state and redirects to the provider. */
export async function GET(req: Request, { params }: Ctx) {
  const { provider } = await params;
  const url = new URL(req.url);
  const locale = cleanLocale(url.searchParams.get("locale"));
  const origin = appOrigin(req);
  const fail = (code: string) =>
    NextResponse.redirect(new URL(`/${locale}/login?error=${code}`, origin));

  if (!dbConfigured()) return fail("oauth_unavailable");
  if (!isOAuthProvider(provider) || !oauthCredentials(provider).configured) {
    return fail("oauth_unavailable");
  }

  try {
    await ensureSchema();
    const sql = getDb();
    if (!(await rateLimitDb(`oauth:${clientIp(req)}`, 40, 10 * 60_000))) {
      return fail("rate_limited");
    }

    await sql`DELETE FROM oauth_states WHERE expires_at <= now()`;
    const state = randomBytes(24).toString("hex");
    const pkce = createPkce();
    const verifier = oauthCredentials(provider).def.pkce ? pkce.verifier : "";
    const expires = new Date(Date.now() + 10 * 60_000).toISOString();

    await sql`
      INSERT INTO oauth_states (state, provider, verifier, locale, expires_at)
      VALUES (${state}, ${provider}, ${verifier}, ${locale}, ${expires})
    `;

    const redirectUri = callbackUrl(req, provider);
    const target = buildAuthorizeUrl(provider, {
      redirectUri,
      state,
      codeChallenge: pkce.challenge,
    });
    return NextResponse.redirect(target);
  } catch (err) {
    console.error("oauth start failed", err);
    return fail("oauth_failed");
  }
}
