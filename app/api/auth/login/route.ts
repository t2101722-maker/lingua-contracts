import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { startSession, verifyPassword } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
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
    const ip = req.headers.get("x-forwarded-for") ?? "local";
    if (
      !rateLimit(`login-ip:${ip}`, 30, 60_000) ||
      !rateLimit(`login:${email}`, 10, 60_000)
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
      | { id: string; email: string; plan: string; password_hash: string }
      | undefined;

    if (!row || !verifyPassword(password, row.password_hash)) {
      return NextResponse.json({ error: "bad_credentials" }, { status: 401 });
    }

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
