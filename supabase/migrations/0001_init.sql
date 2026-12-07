-- =============================================================================
-- Forex Intelligence — 0001_init
-- Standalone schema (no coupling to Portfolio Intelligence).
--   • FX prices are NUMERIC(12,5) — NEVER float. (Account money, later, in minor units.)
--   • Migrations are the source of truth; never hand-edit prod schema.
--   • Avoid destructive migrations.
--   • PAPER-ONLY: no table models a real-money order. There is no live path.
--   • Provenance + quality are first-class on every candle.
-- =============================================================================

create extension if not exists pgcrypto;

-- updated_at trigger helper ----------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end; $$;

-- enums ------------------------------------------------------------------------
do $$ begin
  create type app_role as enum ('owner','admin','viewer');
  create type timeframe as enum ('S5','S10','S15','S30','M1','M5','M15','M30','H1','H4','D');
  create type price_basis as enum ('bid','ask','mid');
  create type data_provider as enum ('oanda','mt5','manual');
  create type candle_quality as enum ('ok','missing','duplicate','out_of_order','stale','suspect');
  create type market_direction as enum ('long','short','none');
  create type account_type as enum ('paper');
  create type audit_action as enum ('create','update','delete','activate','deactivate','ingest','evaluate');
exception when duplicate_object then null; end $$;

-- access -----------------------------------------------------------------------
create table public.app_users (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text,
  role       app_role not null default 'viewer',
  created_at timestamptz not null default now()
);

create or replace function public.is_member()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.app_users u where u.id = auth.uid());
$$;

-- instruments ------------------------------------------------------------------
create table public.instruments (
  id              uuid primary key default gen_random_uuid(),
  symbol          text not null unique,          -- 'EUR_USD'
  display_name    text not null,                 -- 'EUR/USD'
  pip_size        numeric(12,5) not null default 0.00010,
  price_precision smallint not null default 5,
  created_at      timestamptz not null default now()
);

-- operating configurations (VERSIONED; separate from strategy definition) ------
create table public.operating_configs (
  id                     uuid primary key default gen_random_uuid(),
  config_key             text not null,              -- logical name, versions share it
  version                integer not null default 1,
  is_active              boolean not null default false,
  instrument_id          uuid not null references public.instruments(id),
  timezone               text not null default 'America/Denver',
  trading_days           smallint[] not null default '{1,2,3,4}',  -- ISO 1=Mon..7=Sun
  window_start           text not null default '03:00',            -- local HH:MM (inclusive)
  window_end             text not null default '04:00',            -- local HH:MM (exclusive)
  trend_timeframe        timeframe not null default 'M15',
  entry_timeframe        timeframe not null default 'M5',
  reward_to_risk         numeric(6,3) not null default 1.0,
  max_trades_per_session smallint not null default 1,
  account_type           account_type not null default 'paper',
  extra                  jsonb not null default '{}'::jsonb,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  unique (config_key, version)
);
-- At most one active version per logical config.
create unique index operating_configs_one_active
  on public.operating_configs (config_key) where is_active;
create trigger operating_configs_updated before update on public.operating_configs
  for each row execute function public.set_updated_at();

-- strategy definitions + immutable versions -----------------------------------
create table public.strategy_definitions (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  description text,
  created_at  timestamptz not null default now()
);
create table public.strategy_versions (
  id          uuid primary key default gen_random_uuid(),
  strategy_id uuid not null references public.strategy_definitions(id) on delete cascade,
  version     integer not null,
  label       text,                         -- e.g. 'baseline', 'A2+B2'
  is_locked   boolean not null default false,  -- once results exist, never mutate
  rules       jsonb not null,               -- full candidate/threshold snapshot
  created_at  timestamptz not null default now(),
  unique (strategy_id, version)
);

-- market candles (bid/ask/mid in one row; provenance + quality) ----------------
create table public.market_candles (
  id            uuid primary key default gen_random_uuid(),
  instrument_id uuid not null references public.instruments(id),
  timeframe     timeframe not null,
  open_time     timestamptz not null,       -- candle open (UTC)
  close_time    timestamptz not null,       -- candle close (UTC)
  complete      boolean not null default true,
  bid_o numeric(12,5), bid_h numeric(12,5), bid_l numeric(12,5), bid_c numeric(12,5),
  ask_o numeric(12,5), ask_h numeric(12,5), ask_l numeric(12,5), ask_c numeric(12,5),
  mid_o numeric(12,5), mid_h numeric(12,5), mid_l numeric(12,5), mid_c numeric(12,5),
  volume        bigint,
  provider      data_provider not null,
  retrieved_at  timestamptz not null default now(),
  quality       candle_quality not null default 'ok',
  source_meta   jsonb not null default '{}'::jsonb,
  unique (provider, instrument_id, timeframe, open_time)
);
create index market_candles_lookup
  on public.market_candles (instrument_id, timeframe, open_time);

-- append-only audit trail (data / config / rule / strategy changes) ------------
create table public.audit_events (
  id          bigint generated always as identity primary key,
  actor       text,                          -- app_users.id or 'system'
  action      audit_action not null,
  entity_type text not null,
  entity_id   text,
  summary     text,
  data_before jsonb,
  data_after  jsonb,
  created_at  timestamptz not null default now()
);
create index audit_events_entity on public.audit_events (entity_type, entity_id, created_at);

-- RLS: members read reference data; writes are service-role only (bypasses RLS)
alter table public.app_users           enable row level security;
alter table public.instruments         enable row level security;
alter table public.operating_configs   enable row level security;
alter table public.strategy_definitions enable row level security;
alter table public.strategy_versions   enable row level security;
alter table public.market_candles      enable row level security;
alter table public.audit_events        enable row level security;

create policy app_users_self on public.app_users
  for select using (id = auth.uid());
create policy instruments_read on public.instruments
  for select using (public.is_member());
create policy operating_configs_read on public.operating_configs
  for select using (public.is_member());
create policy strategy_definitions_read on public.strategy_definitions
  for select using (public.is_member());
create policy strategy_versions_read on public.strategy_versions
  for select using (public.is_member());
create policy market_candles_read on public.market_candles
  for select using (public.is_member());
create policy audit_events_read on public.audit_events
  for select using (
    exists (select 1 from public.app_users u
            where u.id = auth.uid() and u.role in ('owner','admin'))
  );
-- No INSERT/UPDATE/DELETE policies: only the server (service role) writes.
