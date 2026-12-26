import { NextResponse } from "next/server";
import { endSession } from "@/lib/auth";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }
  await endSession();
  return NextResponse.json({ ok: true });
}
