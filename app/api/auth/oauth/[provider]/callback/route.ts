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

type Db = ReturnType<typeof getDb>;
type UserRow = { id: string; password_hash: string | null };

async function findByIdentity(
  sql: Db,
  provider: OAuthProvider,
  providerId: string
): Promise<UserRow | undefined> {
  const rows =
    provider === "google"
      ? await sql`SELECT id::text AS id, password_hash FROM users WHERE google_id = ${providerId} LIMIT 1`
      : provider === "github"
        ? await sql`SELECT id::text AS id, password_hash FROM users WHERE github_id = ${providerId} LIMIT 1`
        : await sql`SELECT id::text AS id, password_hash FROM users WHERE yandex_id = ${providerId} LIMIT 1`;
  return rows[0] as UserRow | undefined;
}

async function findById(sql: Db, id: string): Promise<UserRow | undefined> {
  const rows = await sql`
    SELECT id::text AS id, password_hash FROM users WHERE id = ${id} LIMIT 1
  `;
  return rows[0] as UserRow | undefined;
}

async function linkIdentity(
  sql: Db,
  provider: OAuthProvider,
  userId: string,
  providerId: string,
  name: string,
  avatar: string
): Promise<void> {
  const safeName = name.slice(0, 150);
  const safeAvatar = avatar.slice(0, 500);
  if (provider === "google") {
    await sql`
      UPDATE users SET google_id = ${providerId},
        name = COALESCE(NULLIF(name, ''), ${safeName}),
        avatar_url = COALESCE(NULLIF(avatar_url, ''), ${safeAvatar})
      WHERE id = ${userId}
    `;
  } else if (provider === "github") {
    await sql`
      UPDATE users SET github_id = ${providerId},
        name = COALESCE(NULLIF(name, ''), ${safeName}),
        avatar_url = COALESCE(NULLIF(avatar_url, ''), ${safeAvatar})
      WHERE id = ${userId}
    `;
  } else {
    await sql`
      UPDATE users SET yandex_id = ${providerId},
        name = COALESCE(NULLIF(name, ''), ${safeName}),
        avatar_url = COALESCE(NULLIF(avatar_url, ''), ${safeAvatar})
      WHERE id = ${userId}
    `;
  }
}

async function createUser(
  sql: Db,
  provider: OAuthProvider,
  email: string,
  providerId: string,
  name: string,
  avatar: string
): Promise<UserRow | undefined> {
  const safeName = name.slice(0, 150);
  const safeAvatar = avatar.slice(0, 500);
  const rows =
    provider === "google"
      ? await sql`
          INSERT INTO users (email, password_hash, google_id, name, avatar_url)
          VALUES (${email}, NULL, ${providerId}, ${safeName}, ${safeAvatar})
          ON CONFLICT (email) DO NOTHING
          RETURNING id::text AS id, password_hash
        `
      : provider === "github"
        ? await sql`
            INSERT INTO users (email, password_hash, github_id, name, avatar_url)
            VALUES (${email}, NULL, ${providerId}, ${safeName}, ${safeAvatar})
            ON CONFLICT (email) DO NOTHING
            RETURNING id::text AS id, password_hash
          `
        : await sql`
            INSERT INTO users (email, password_hash, yandex_id, name, avatar_url)
            VALUES (${email}, NULL, ${providerId}, ${safeName}, ${safeAvatar})
            ON CONFLICT (email) DO NOTHING
            RETURNING id::text AS id, password_hash
          `;
  return rows[0] as UserRow | undefined;
}

/** Handles the provider redirect: checks state, loads the profile, signs the user in. */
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

    // 1. Already linked to this provider account.
    let user = await findByIdentity(sql, provider, profile.id);

    if (!user) {
      // 2. Same email exists. Link only to an OAuth-only account.
      // An account with a password is not linked automatically, because that
      // would let whoever set the password keep access to a Google-owned email.
      const byEmail = await sql`
        SELECT id::text AS id, password_hash FROM users WHERE email = ${profile.email} LIMIT 1
      `;
      const existing = byEmail[0] as UserRow | undefined;
      if (existing) {
        if (existing.password_hash) return redirectTo("oauth_conflict");
        await linkIdentity(
          sql,
          provider,
          existing.id,
          profile.id,
          profile.name,
          profile.avatar
        );
        user = (await findById(sql, existing.id)) ?? undefined;
        const linked = await findByIdentity(sql, provider, profile.id);
        if (!linked) return redirectTo("oauth_failed");
        user = linked;
      } else {
        // 3. New account.
        const created = await createUser(
          sql,
          provider,
          profile.email,
          profile.id,
          profile.name,
          profile.avatar
        );
        user = created ?? (await findByIdentity(sql, provider, profile.id));
        if (!user) {
          // A parallel request created the email account in the meantime.
          const raced = await sql`
            SELECT id::text AS id, password_hash FROM users WHERE email = ${profile.email} LIMIT 1
          `;
          const racedRow = raced[0] as UserRow | undefined;
          if (!racedRow || racedRow.password_hash) {
            return redirectTo("oauth_conflict");
          }
          await linkIdentity(
            sql,
            provider,
            racedRow.id,
            profile.id,
            profile.name,
            profile.avatar
          );
          user = (await findByIdentity(sql, provider, profile.id)) ?? undefined;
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
