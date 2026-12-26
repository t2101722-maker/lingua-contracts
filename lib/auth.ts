import { cookies } from "next/headers";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { ensureSchema, getDb } from "./db";

export const SESSION_COOKIE = "lc_session";
const SESSION_DAYS = 30;
const MAX_SESSIONS_PER_USER = 10;

export type SessionUser = {
  id: string;
  email: string;
  plan: string;
  contractsCreated: number;
  invoicesCreated: number;
  hasPassword: boolean;
  createdAt?: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  try {
    const salt = Buffer.from(parts[1], "hex");
    const expected = Buffer.from(parts[2], "hex");
    const actual = scryptSync(password, salt, expected.length);
    return expected.length === actual.length && timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

/** Hash of the current request's session token, if any. */
export async function getSessionTokenHash(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return token ? hashToken(token) : null;
}

/** Creates a session row and sets the http-only cookie. */
export async function startSession(userId: string): Promise<void> {
  await ensureSchema();
  const sql = getDb();
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  // Drop expired sessions and keep only the newest ones for this user.
  await sql`DELETE FROM sessions WHERE expires_at <= now()`;
  await sql`
    DELETE FROM sessions
    WHERE user_id = ${userId}
      AND token_hash NOT IN (
        SELECT token_hash FROM sessions
        WHERE user_id = ${userId}
        ORDER BY created_at DESC
        LIMIT ${MAX_SESSIONS_PER_USER - 1}
      )
  `;
  await sql`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (${hashToken(token)}, ${userId}, ${expires.toISOString()})
  `;
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

function clearCookie(store: Awaited<ReturnType<typeof cookies>>) {
  store.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function endSession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    try {
      await ensureSchema();
      const sql = getDb();
      await sql`DELETE FROM sessions WHERE token_hash = ${hashToken(token)}`;
    } catch {
      // ignore: the cookie is removed anyway
    }
  }
  clearCookie(store);
}

/** Signs the user out on every device. */
export async function endAllSessions(userId: string): Promise<void> {
  await ensureSchema();
  const sql = getDb();
  await sql`DELETE FROM sessions WHERE user_id = ${userId}`;
  const store = await cookies();
  clearCookie(store);
}

/**
 * Removes all sessions of the user except the one making this request.
 * Used after a password change so stolen sessions stop working.
 */
export async function endOtherSessions(userId: string): Promise<void> {
  await ensureSchema();
  const sql = getDb();
  const current = await getSessionTokenHash();
  if (current) {
    await sql`
      DELETE FROM sessions
      WHERE user_id = ${userId} AND token_hash <> ${current}
    `;
  } else {
    await sql`DELETE FROM sessions WHERE user_id = ${userId}`;
  }
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    if (!token) return null;
    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      SELECT u.id::text AS id, u.email, u.plan,
             u.contracts_created AS "contractsCreated", u.invoices_created AS "invoicesCreated",
             (u.password_hash IS NOT NULL) AS "hasPassword",
             u.created_at AS "createdAt"
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ${hashToken(token)} AND s.expires_at > now()
      LIMIT 1
    `;
    const row = rows[0] as SessionUser | undefined;
    return row ?? null;
  } catch {
    return null;
  }
}
