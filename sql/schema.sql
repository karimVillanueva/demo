-- Ejecutar en PostgreSQL. Ajusta roles y esquema a tu instalación de PostgREST.
create table if not exists public.product_interactions (
  id bigint generated always as identity primary key,
  visitor_id uuid not null,
  product_id text not null check (length(product_id) between 1 and 80),
  product_name text not null check (length(product_name) between 1 and 120),
  category text not null check (length(category) between 1 and 80),
  occurred_at timestamptz not null default now(),
  page_path text not null check (left(page_path, 1) = '/'),
  referrer text,
  user_agent text,
  ip_hash char(64),
  consent_version text not null,
  app_env text not null,
  created_at timestamptz not null default now()
);

create index if not exists product_interactions_visitor_idx on public.product_interactions(visitor_id, occurred_at desc);
create index if not exists product_interactions_product_idx on public.product_interactions(product_id, occurred_at desc);

-- Política sugerida: PostgREST debe exponer un rol exclusivo de inserción,
-- sin SELECT, UPDATE ni DELETE desde la aplicación pública.
-- revoke all on public.product_interactions from public;
-- grant insert on public.product_interactions to app_event_writer;
-- grant usage, select on sequence public.product_interactions_id_seq to app_event_writer;

comment on table public.product_interactions is 'Eventos seudónimos de interés en productos, sujetos a consentimiento.';
