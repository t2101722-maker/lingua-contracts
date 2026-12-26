import { NextResponse } from "next/server";
import { dbConfigured } from "@/lib/db";
import { endAllSessions, getCurrentUser } from "@/lib/auth";
import { rateLimit } from "@/lib/rateLimit";
import { sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

/** Signs the user out on all devices, including this one. */
export async function POST(req: Request) {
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
  if (!rateLimit(`logout-all:${user.id}`, 10, 10 * 60_000)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    await endAllSessions(user.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("logout all failed", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
