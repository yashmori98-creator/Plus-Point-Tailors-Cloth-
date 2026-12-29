-- Run this once in Supabase -> SQL Editor -> New Query -> Run

create table if not exists public.site_config (
  id text primary key,
  animations_enabled boolean not null default true,
  prices jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_config (id, animations_enabled, prices)
values ('main', true, '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_config enable row level security;

drop policy if exists "Public read site_config" on public.site_config;
create policy "Public read site_config"
  on public.site_config for select
  using (true);

drop policy if exists "Authenticated update site_config" on public.site_config;
create policy "Authenticated update site_config"
  on public.site_config for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated insert site_config" on public.site_config;
create policy "Authenticated insert site_config"
  on public.site_config for insert
  to authenticated
  with check (true);
