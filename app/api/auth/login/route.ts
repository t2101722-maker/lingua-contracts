import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { startSession, verifyPassword } from "@/lib/auth";
import { rateLimit, rateLimitDb, rateLimitReset } from "@/lib/rateLimit";
import { clientIp, sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

// A valid-format hash with no real password behind it. Checking it for unknown
// emails keeps the response time similar and reveals nothing about accounts.
const DUMMY_HASH = `scrypt$${"00".repeat(16)}$${"00".repeat(64)}`;

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }

  try {
    const body = (await req.json().catch(() => null)) as
      | { email?: unknown; password?: unknown }
      | null;
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    }
    const ip = clientIp(req);
    if (
      !rateLimit(`login-ip:${ip}`, 30, 60_000) ||
      !rateLimit(`login:${email}`, 10, 60_000)
    ) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }
    if (
      !(await rateLimitDb(`login-ip:${ip}`, 60, 10 * 60_000)) ||
      !(await rateLimitDb(`login-email:${email}`, 10, 5 * 60_000))
    ) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      SELECT id::text AS id, email, plan, password_hash
      FROM users WHERE email = ${email} LIMIT 1
    `;
    const row = rows[0] as
      | { id: string; email: string; plan: string; password_hash: string | null }
      | undefined;

    const stored = row?.password_hash ?? "";
    const ok = verifyPassword(password, stored || DUMMY_HASH) && Boolean(stored);
    if (!row || !ok || !stored) {
      return NextResponse.json({ error: "bad_credentials" }, { status: 401 });
    }

    // A good login clears the failed-attempt counter for this email.
    await rateLimitReset(`login-email:${email}`);
    await startSession(row.id);
    return NextResponse.json({
      ok: true,
      user: { id: row.id, email: row.email, plan: row.plan },
    });
  } catch (err) {
    console.error("login failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
