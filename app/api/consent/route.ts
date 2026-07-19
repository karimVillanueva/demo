import { NextResponse } from "next/server";
import { z } from "zod";
import { CONSENT_COOKIE, safeOrigin, VISITOR_COOKIE } from "@/lib/security";

const schema = z.object({ choice: z.enum(["accept", "reject"]) });

export async function POST(request: Request) {
  if (!safeOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });

  const response = NextResponse.json({ ok: true, choice: parsed.data.choice });
  response.cookies.set(CONSENT_COOKIE, parsed.data.choice === "accept" ? "analytics-v1" : "rejected-v1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
    priority: "high",
  });

  if (parsed.data.choice === "reject") response.cookies.delete(VISITOR_COOKIE);
  return response;
}
