import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { clean, cleanLocale } from "@/lib/validate";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Backup copy of a Pro request, stored in the site database. */
export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }

  try {
    const ip = req.headers.get("x-forwarded-for") ?? "local";
    if (!rateLimit(`pro-request:${ip}`, 10, 60_000)) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }

    const body = (await req.json().catch(() => null)) as
      | { email?: unknown; locale?: unknown }
      | null;
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!EMAIL_RE.test(email) || email.length > 254) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }
    const locale = cleanLocale(body?.locale || clean(body?.locale, 5));

    await ensureSchema();
    const sql = getDb();
    await sql`
      INSERT INTO pro_requests (email, locale) VALUES (${email}, ${locale})
    `;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("pro request failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
