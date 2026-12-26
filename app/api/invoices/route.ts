import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { invoiceTotal } from "@/lib/invoice";
import { cleanInvoiceInput, cleanLocale } from "@/lib/validate";
import { FREE_LIMITS, isPro } from "@/lib/plans";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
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

    if (!isPro(user.plan)) {
      const counted = (await sql`
        SELECT count(*)::int AS n FROM invoices WHERE user_id = ${user.id}
      `) as unknown as Array<{ n: number }>;
      if ((counted[0]?.n ?? 0) >= FREE_LIMITS.invoices) {
        return NextResponse.json({ error: "plan_limit" }, { status: 402 });
      }
    }

    const total = invoiceTotal(input);
    // Dates are required by the table: fall back to today when a field is empty.
    const today = new Date().toISOString().slice(0, 10);
    const issueDate = input.issueDate || today;
    const dueDate = input.dueDate || issueDate;
    const rows = await sql`
      INSERT INTO invoices (user_id, number, locale, client_name, currency, total, status, issue_date, due_date, data)
      VALUES (${user.id}, ${input.number}, ${locale}, ${input.clientName}, ${input.currency},
              ${total}, ${input.status}, ${issueDate}, ${dueDate},
              ${JSON.stringify(input)}::jsonb)
      RETURNING id::text AS id, number, created_at AS "createdAt"
    `;
    return NextResponse.json({ invoice: rows[0] }, { status: 201 });
  } catch (err) {
    console.error("save invoice failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
