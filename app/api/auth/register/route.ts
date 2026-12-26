import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { hashPassword, startSession } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { passwordProblem } from "@/lib/password";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }

  try {
    const ip = req.headers.get("x-forwarded-for") ?? "local";
    if (!rateLimit(`register:${ip}`, 10, 60_000)) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    const body = (await req.json().catch(() => null)) as
      | { email?: unknown; password?: unknown }
      | null;
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }
    const problem = passwordProblem(password, email);
    if (problem) {
      return NextResponse.json(
        { error: "weak_password", reason: problem },
        { status: 400 }
      );
    }

    await ensureSchema();
    const sql = getDb();

    const existing = await sql`SELECT id FROM users WHERE email = ${email} LIMIT 1`;
    if (existing.length > 0) {
      return NextResponse.json({ error: "email_taken" }, { status: 409 });
    }

    const rows = await sql`
      INSERT INTO users (email, password_hash)
      VALUES (${email}, ${hashPassword(password)})
      RETURNING id::text AS id, email, plan
    `;
    const user = rows[0] as { id: string; email: string; plan: string };
    await startSession(user.id);

    return NextResponse.json({ ok: true, user });
  } catch (err) {
    console.error("register failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
