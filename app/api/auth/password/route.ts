import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import {
  endOtherSessions,
  getCurrentUser,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";
import { rateLimit, rateLimitDb } from "@/lib/rateLimit";
import { passwordProblem } from "@/lib/password";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

/**
 * Sets or changes the account password.
 * - With an existing password, the current password is required.
 * - On an OAuth-only account (no password yet) the session is enough to set one.
 * After a change, all other sessions are signed out.
 */
export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  if (
    !rateLimit(`password:${user.id}`, 10, 10 * 60_000) ||
    !(await rateLimitDb(`password:${user.id}`, 15, 30 * 60_000))
  ) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    const body = (await req.json().catch(() => null)) as
      | { currentPassword?: unknown; newPassword?: unknown }
      | null;
    const currentPassword =
      typeof body?.currentPassword === "string" ? body.currentPassword : "";
    const newPassword =
      typeof body?.newPassword === "string" ? body.newPassword : "";

    const problem = passwordProblem(newPassword, user.email);
    if (problem) {
      return NextResponse.json(
        { error: "weak_password", reason: problem },
        { status: 400 }
      );
    }

    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      SELECT password_hash FROM users WHERE id = ${user.id} LIMIT 1
    `;
    const row = rows[0] as { password_hash: string | null } | undefined;
    if (!row) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    if (row.password_hash) {
      if (
        !currentPassword ||
        !verifyPassword(currentPassword, row.password_hash)
      ) {
        return NextResponse.json({ error: "bad_credentials" }, { status: 403 });
      }
    }

    await sql`
      UPDATE users SET password_hash = ${hashPassword(newPassword)}
      WHERE id = ${user.id}
    `;
    // Stolen or old sessions stop working right away.
    await endOtherSessions(user.id);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("password change failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
