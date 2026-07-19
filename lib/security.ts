import crypto from "node:crypto";

export const VISITOR_COOKIE = "tp_visitor";
export const CONSENT_COOKIE = "tp_consent";

export function newVisitorId(): string {
  return crypto.randomUUID();
}

export function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  const salt = process.env.IP_HASH_SALT;
  if (!salt) return null;
  return crypto.createHmac("sha256", salt).update(ip).digest("hex");
}

export function safeOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export function compactUserAgent(value: string | null): string | null {
  if (!value) return null;
  return value.slice(0, 300);
}
