import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { products, productIds } from "@/lib/products";
import { insertProductInteraction } from "@/lib/postgrest";
import { rateLimit } from "@/lib/rate-limit";
import {
  compactUserAgent,
  CONSENT_COOKIE,
  hashIp,
  newVisitorId,
  safeOrigin,
  VISITOR_COOKIE,
} from "@/lib/security";

const schema = z.object({
  productId: z.string().min(1).max(80),
  pagePath: z.string().startsWith("/").max(200).default("/"),
});

export async function POST(request: Request) {
  if (!safeOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Origen no permitido." }, { status: 403 });
  }

  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const limiterKey = hashIp(forwarded) ?? "anonymous";
  const limited = rateLimit(limiterKey);

  if (!limited.allowed) {
    return NextResponse.json(
      { ok: false, error: "Demasiadas solicitudes." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !productIds.has(parsed.data.productId)) {
    return NextResponse.json({ ok: false, error: "Producto inválido." }, { status: 400 });
  }

  const cookieStore = await cookies();
  const consent = cookieStore.get(CONSENT_COOKIE)?.value;
  if (consent !== "analytics-v1") {
    return NextResponse.json({ ok: false, tracked: false, reason: "consent_required" }, { status: 202 });
  }

  const product = products.find((item) => item.id === parsed.data.productId)!;
  const currentVisitor = cookieStore.get(VISITOR_COOKIE)?.value;
  const visitorId = currentVisitor && /^[0-9a-f-]{36}$/i.test(currentVisitor)
    ? currentVisitor
    : newVisitorId();

  try {
    await insertProductInteraction({
      visitor_id: visitorId,
      product_id: product.id,
      product_name: product.name,
      category: product.category,
      occurred_at: new Date().toISOString(),
      page_path: parsed.data.pagePath,
      referrer: headerStore.get("referer")?.slice(0, 500) ?? null,
      user_agent: compactUserAgent(headerStore.get("user-agent")),
      ip_hash: hashIp(forwarded),
      consent_version: "analytics-v1",
      app_env: process.env.APP_ENV ?? process.env.NODE_ENV,
    });
  } catch (error) {
    console.error("No fue posible registrar la interacción.", error);
    return NextResponse.json({ ok: false, error: "No fue posible registrar la interacción." }, { status: 502 });
  }

  const response = NextResponse.json({ ok: true, tracked: true });
  if (!currentVisitor) {
    response.cookies.set(VISITOR_COOKIE, visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 180,
      priority: "high",
    });
  }
  return response;
}
