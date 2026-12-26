import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { contractNumber, type ContractInput } from "@/lib/contract";
import { cleanContractInput, cleanLocale } from "@/lib/validate";
import { FREE_LIMITS, isPro } from "@/lib/plans";

export const runtime = "nodejs";

export async function GET() {
  if (!dbConfigured()) {
    return NextResponse.json({ error: "db_unavailable" }, { status: 503 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  try {
    await ensureSchema();
    const sql = getDb();
    const rows = await sql`
      SELECT id::text AS id, number, locale, client_name AS "clientName",
             service, amount, currency, created_at AS "createdAt",
             updated_at AS "updatedAt"
      FROM contracts
      WHERE user_id = ${user.id}
      ORDER BY updated_at DESC
      LIMIT 100
    `;
    return NextResponse.json({ contracts: rows });
  } catch (err) {
    console.error("list contracts failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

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
    const input = cleanContractInput(body?.input) as ContractInput | null;
    if (!input) {
      return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    }

    await ensureSchema();
    const sql = getDb();

    if (!isPro(user.plan)) {
      const counted = (await sql`
        SELECT count(*)::int AS n FROM contracts WHERE user_id = ${user.id}
      `) as unknown as Array<{ n: number }>;
      if ((counted[0]?.n ?? 0) >= FREE_LIMITS.contracts) {
        return NextResponse.json({ error: "plan_limit" }, { status: 402 });
      }
    }

    const number = contractNumber(new Date());
    const rows = await sql`
      INSERT INTO contracts (user_id, number, locale, client_name, service, amount, currency, data)
      VALUES (${user.id}, ${number}, ${locale}, ${input.clientName}, ${input.service},
              ${input.amount}, ${input.currency}, ${JSON.stringify(input)}::jsonb)
      RETURNING id::text AS id, number, created_at AS "createdAt"
    `;
    return NextResponse.json({ contract: rows[0] }, { status: 201 });
  } catch (err) {
    console.error("save contract failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
