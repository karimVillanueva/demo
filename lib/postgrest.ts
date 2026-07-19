type ProductInteraction = {
  visitor_id: string;
  product_id: string;
  product_name: string;
  category: string;
  occurred_at: string;
  page_path: string;
  referrer: string | null;
  user_agent: string | null;
  ip_hash: string | null;
  consent_version: string;
  app_env: string;
};

export async function insertProductInteraction(event: ProductInteraction): Promise<void> {
  const baseUrl = process.env.POSTGREST_URL;
  const token = process.env.POSTGREST_SERVICE_TOKEN;
  const resource = process.env.POSTGREST_PRODUCT_EVENTS_RESOURCE ?? "product_interactions";

  if (!baseUrl || !token) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[demo] Interacción no persistida; configura PostgREST.", event);
      return;
    }
    throw new Error("PostgREST no está configurado.");
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/${encodeURIComponent(resource)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(event),
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`PostgREST ${response.status}: ${detail.slice(0, 300)}`);
  }
}
