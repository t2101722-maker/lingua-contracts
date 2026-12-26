import { NextResponse } from "next/server";
import { dbConfigured, ensureSchema, getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { contractNumber, type ContractInput } from "@/lib/contract";
import { cleanContractInput, cleanLocale } from "@/lib/validate";
import { FREE_LIMITS } from "@/lib/plans";
import { sameOrigin } from "@/lib/security";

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
    const input = cleanContractInput(body?.input) as ContractInput | null;
    if (!input) {
      return NextResponse.json({ error: "invalid_input" }, { status: 400 });
    }

    await ensureSchema();
    const sql = getDb();

    // The Free limit counts every contract ever created by this account,
    // so deleting a contract does not free a place. One statement keeps it race-safe.
    const number = contractNumber(new Date());
    const rows = await sql`
      WITH bumped AS (
        UPDATE users
        SET contracts_created = contracts_created + 1
        WHERE id = ${user.id}
          AND (plan IN ('pro', 'business') OR contracts_created < ${FREE_LIMITS.contracts}::int)
        RETURNING id
      )
      INSERT INTO contracts (user_id, number, locale, client_name, service, amount, currency, data)
      SELECT ${user.id}, ${number}, ${locale}, ${input.clientName}, ${input.service},
             ${input.amount}, ${input.currency}, ${JSON.stringify(input)}::jsonb
      FROM bumped
      RETURNING id::text AS id, number, created_at AS "createdAt"
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "plan_limit" }, { status: 402 });
    }
    return NextResponse.json({ contract: rows[0] }, { status: 201 });
  } catch (err) {
    console.error("save contract failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
