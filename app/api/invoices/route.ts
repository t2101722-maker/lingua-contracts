import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { invoiceTotal } from "@/lib/invoice";
import { cleanInvoiceInput, cleanLocale } from "@/lib/validate";
import { FREE_LIMITS } from "@/lib/plans";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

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
    // The Free limit counts every invoice ever created by this account,
    // so deleting an invoice does not free a place. One statement keeps it race-safe.
    const rows = await sql`
      WITH bumped AS (
        UPDATE users
        SET invoices_created = invoices_created + 1
        WHERE id = ${user.id}
          AND (plan IN ('pro', 'business') OR invoices_created < ${FREE_LIMITS.invoices}::int)
        RETURNING id
      )
      INSERT INTO invoices (user_id, number, locale, client_name, currency, total, status, issue_date, due_date, data)
      SELECT ${user.id}, ${input.number}, ${locale}, ${input.clientName}, ${input.currency},
             ${total}, ${input.status}, ${issueDate}, ${dueDate},
             ${JSON.stringify(input)}::jsonb
      FROM bumped
      RETURNING id::text AS id, number, created_at AS "createdAt"
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "plan_limit" }, { status: 402 });
    }
    return NextResponse.json({ invoice: rows[0] }, { status: 201 });
  } catch (err) {
    console.error("save invoice failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
