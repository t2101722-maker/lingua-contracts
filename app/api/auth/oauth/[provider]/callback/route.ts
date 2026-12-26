import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { startSession } from "@/lib/auth";
import {
  appOrigin,
  callbackUrl,
  exchangeCodeAndFetchProfile,
  isOAuthProvider,
  oauthCredentials,
  type OAuthProvider,
} from "@/lib/oauth";
import { cleanLocale } from "@/lib/validate";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ provider: string }> };

type UserRow = { id: string; password_hash: string | null };

/** Handles the Google redirect: checks state, loads the profile, signs the user in. */
export async function GET(req: Request, { params }: Ctx) {
  const { provider: rawProvider } = await params;
  const url = new URL(req.url);
  const origin = appOrigin(req);
  let locale = "ru";
  const redirectTo = (code: string) =>
    NextResponse.redirect(new URL(`/${locale}/login?error=${code}`, origin));

  if (
    !dbConfigured() ||
    !isOAuthProvider(rawProvider) ||
    !oauthCredentials(rawProvider).configured
  ) {
    return redirectTo("oauth_unavailable");
  }
  const provider: OAuthProvider = rawProvider;

  const state = url.searchParams.get("state") ?? "";
  const code = url.searchParams.get("code") ?? "";
  if (!state || !code) return redirectTo("oauth_failed");

  try {
    await ensureSchema();
    const sql = getDb();

    const states = await sql`
      SELECT provider, verifier, locale
      FROM oauth_states
      WHERE state = ${state} AND expires_at > now()
      LIMIT 1
    `;
    await sql`DELETE FROM oauth_states WHERE state = ${state}`;
    const stateRow = states[0] as
      | { provider: string; verifier: string; locale: string }
      | undefined;
    if (!stateRow) return redirectTo("oauth_failed");
    locale = cleanLocale(stateRow.locale);
    if (stateRow.provider !== provider) return redirectTo("oauth_failed");

    const profile = await exchangeCodeAndFetchProfile(
      provider,
      code,
      callbackUrl(req, provider),
      stateRow.verifier
    );
    if (!profile) return redirectTo("oauth_failed");

    const safeName = profile.name.slice(0, 150);
    const safeAvatar = profile.avatar.slice(0, 500);

    // 1. Already linked to this Google account.
    let user = (
      await sql`
        SELECT id::text AS id, password_hash FROM users
        WHERE google_id = ${profile.id} LIMIT 1
      `
    )[0] as UserRow | undefined;

    if (!user) {
      // 2. Same email exists. Link only to an OAuth-only account.
      // An account with a password is not linked automatically, because that
      // would let whoever set the password keep access to a Google-owned email.
      const existing = (
        await sql`
          SELECT id::text AS id, password_hash FROM users
          WHERE email = ${profile.email} LIMIT 1
        `
      )[0] as UserRow | undefined;

      if (existing) {
        if (existing.password_hash) return redirectTo("oauth_conflict");
        await sql`
          UPDATE users SET google_id = ${profile.id},
            name = COALESCE(NULLIF(name, ''), ${safeName}),
            avatar_url = COALESCE(NULLIF(avatar_url, ''), ${safeAvatar})
          WHERE id = ${existing.id}
        `;
        user = (
          await sql`
            SELECT id::text AS id, password_hash FROM users
            WHERE google_id = ${profile.id} LIMIT 1
          `
        )[0] as UserRow | undefined;
      } else {
        // 3. New account.
        const created = (
          await sql`
            INSERT INTO users (email, password_hash, google_id, name, avatar_url)
            VALUES (${profile.email}, NULL, ${profile.id}, ${safeName}, ${safeAvatar})
            ON CONFLICT (email) DO NOTHING
            RETURNING id::text AS id, password_hash
          `
        )[0] as UserRow | undefined;
        user = created;
        if (!user) {
          // A parallel request created the email account in the meantime.
          const raced = (
            await sql`
              SELECT id::text AS id, password_hash FROM users
              WHERE email = ${profile.email} LIMIT 1
            `
          )[0] as UserRow | undefined;
          if (!raced || raced.password_hash) return redirectTo("oauth_conflict");
          await sql`
            UPDATE users SET google_id = ${profile.id},
              name = COALESCE(NULLIF(name, ''), ${safeName}),
              avatar_url = COALESCE(NULLIF(avatar_url, ''), ${safeAvatar})
            WHERE id = ${raced.id}
          `;
          user = (
            await sql`
              SELECT id::text AS id, password_hash FROM users
              WHERE google_id = ${profile.id} LIMIT 1
            `
          )[0] as UserRow | undefined;
        }
      }
    }

    if (!user) return redirectTo("oauth_failed");

    await startSession(user.id);
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, origin));
  } catch (err) {
    console.error("oauth callback failed", err);
    return redirectTo("oauth_failed");
  }
}
