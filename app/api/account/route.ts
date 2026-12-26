import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { endSession, getCurrentUser, verifyPassword } from "@/lib/auth";
import { rateLimit, rateLimitDb } from "@/lib/rateLimit";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

/**
 * Deletes the signed-in account with all contracts, invoices and sessions.
 * Password accounts must send the current password. Accounts without a
 * password (OAuth sign-in) must send confirm: "DELETE".
 */
export async function DELETE(req: Request) {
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
    !rateLimit(`account-delete:${user.id}`, 5, 10 * 60_000) ||
    !(await rateLimitDb(`account-delete:${user.id}`, 10, 60 * 60_000))
  ) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    const body = (await req.json().catch(() => null)) as
      | { password?: unknown; confirm?: unknown }
      | null;
    const password = typeof body?.password === "string" ? body.password : "";
    const confirm = typeof body?.confirm === "string" ? body.confirm : "";

    await ensureSchema();
    const sql = getDb();

    const rows = (await sql`
      SELECT password_hash FROM users WHERE id = ${user.id} LIMIT 1
    `) as unknown as Array<{ password_hash: string | null }>;
    const row = rows[0];
    if (!row) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }

    if (row.password_hash) {
      if (!password || !verifyPassword(password, row.password_hash)) {
        return NextResponse.json({ error: "bad_credentials" }, { status: 403 });
      }
    } else if (confirm.trim().toUpperCase() !== "DELETE") {
      return NextResponse.json({ error: "confirm_required" }, { status: 400 });
    }

    // Remove Pro requests tied to this email, as the Privacy Policy says.
    await sql`DELETE FROM pro_requests WHERE email = ${user.email}`;
    // Sessions, contracts and invoices are removed by ON DELETE CASCADE.
    await sql`DELETE FROM users WHERE id = ${user.id}`;
    await endSession();

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("delete account failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
