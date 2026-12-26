import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { invoiceTotal } from "@/lib/invoice";
import { cleanInvoiceInput, cleanLocale, UUID_RE } from "@/lib/validate";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  try {
    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      SELECT id::text AS id, number, locale, data, created_at AS "createdAt"
      FROM invoices WHERE id = ${id} AND user_id = ${user.id} LIMIT 1
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ invoice: rows[0] });
  } catch (err) {
    console.error("get invoice failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Ctx) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  try {
    const body = (await req.json().catch(() => null)) as
      | { locale?: unknown; input?: unknown }
      | null;
    const locale = cleanLocale(body?.locale);
    const input = cleanInvoiceInput(body?.input);
    if (!input) {
      return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    }

    await ensureSchema();
    const sql = getDb();
    const total = invoiceTotal(input);
    // Dates are required by the table: fall back to today when a field is empty.
    const today = new Date().toISOString().slice(0, 10);
    const issueDate = input.issueDate || today;
    const dueDate = input.dueDate || issueDate;
    const rows = await sql`
      UPDATE invoices
      SET number = ${input.number}, locale = ${locale}, client_name = ${input.clientName},
          currency = ${input.currency}, total = ${total}, status = ${input.status},
          issue_date = ${issueDate}, due_date = ${dueDate},
          data = ${JSON.stringify(input)}::jsonb, updated_at = now()
      WHERE id = ${id} AND user_id = ${user.id}
      RETURNING id::text AS id, number, updated_at AS "updatedAt"
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ invoice: rows[0] });
  } catch (err) {
    console.error("update invoice failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { id } = await params;
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  try {
    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      DELETE FROM invoices WHERE id = ${id} AND user_id = ${user.id} RETURNING id
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("delete invoice failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
