import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { hashPassword, startSession } from "@/lib/auth";
import { rateLimit, rateLimitDb } from "@/lib/rateLimit";
import { passwordProblem } from "@/lib/password";
import { clientIp, sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }

  try {
    const ip = clientIp(req);
    if (
      !rateLimit(`register:${ip}`, 10, 60_000) ||
      !(await rateLimitDb(`register:${ip}`, 20, 10 * 60_000))
    ) {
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

    // One statement is safe against two parallel sign-ups with the same email.
    const rows = await sql`
      INSERT INTO users (email, password_hash)
      VALUES (${email}, ${hashPassword(password)})
      ON CONFLICT (email) DO NOTHING
      RETURNING id::text AS id, email, plan
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "email_taken" }, { status: 409 });
    }
    const user = rows[0] as { id: string; email: string; plan: string };
    await startSession(user.id);

    return NextResponse.json({ ok: true, user });
  } catch (err) {
    console.error("register failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
