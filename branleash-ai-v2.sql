-- Branleash One v1 — one download / one account / one pack subscription
-- + Branleash AI commands for SCMS, SCCMS, GADMS, BMS, CMS.
-- Run ONCE in Supabase > SQL Editor. Safe to re-run. No data deleted.
-- Requires: public.businesses, public.my_business_ids(),
--           branleash-link-subscription-v1.sql (handoffs + per-software subs).
-- Paid activation is server-side only: customers can start a TRIAL row,
-- only the payment webhook (service_role) can set status='active'.

create table if not exists public.branleash_pack_subscriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null unique references public.businesses(id) on delete cascade,
  plan text not null default 'base' check (plan in ('base','advance','pro')),
  billing_cycle text not null default 'monthly' check (billing_cycle in ('monthly','yearly')),
  status text not null default 'trial' check (status in ('trial','active','expired','cancelled')),
  started_at timestamptz not null default now(),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.branleash_pack_subscriptions enable row level security;
alter table public.branleash_pack_subscriptions force row level security;
revoke all on public.branleash_pack_subscriptions from anon;
grant select, insert, update on public.branleash_pack_subscriptions to authenticated;
grant all on public.branleash_pack_subscriptions to service_role;
drop policy if exists pack_select_own on public.branleash_pack_subscriptions;
create policy pack_select_own on public.branleash_pack_subscriptions
  for select to authenticated
  using (business_id in (select public.my_business_ids()));
drop policy if exists pack_trial_insert_own on public.branleash_pack_subscriptions;
create policy pack_trial_insert_own on public.branleash_pack_subscriptions
  for insert to authenticated
  with check (business_id in (select public.my_business_ids()) and status = 'trial');
drop policy if exists pack_trial_update_own on public.branleash_pack_subscriptions;
create policy pack_trial_update_own on public.branleash_pack_subscriptions
  for update to authenticated
  using (business_id in (select public.my_business_ids()) and status = 'trial')
  with check (business_id in (select public.my_business_ids()) and status = 'trial');

create table if not exists public.branleash_ai_commands (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  prompt text not null,
  target_app text not null check (target_app in ('SCMS','SCCMS','GADMS','BMS','CMS')),
  action text not null default '',
  status text not null default 'waiting_approval'
    check (status in ('draft','waiting_approval','approved','done','rejected','cancelled')),
  calculation jsonb not null default '{}'::jsonb,
  result text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists branleash_ai_commands_idx
  on public.branleash_ai_commands(business_id, status, created_at desc);
alter table public.branleash_ai_commands enable row level security;
alter table public.branleash_ai_commands force row level security;
revoke all on public.branleash_ai_commands from anon;
grant select, insert, update on public.branleash_ai_commands to authenticated;
grant all on public.branleash_ai_commands to service_role;
drop policy if exists ai_commands_own on public.branleash_ai_commands;
create policy ai_commands_own on public.branleash_ai_commands
  for all to authenticated
  using (business_id in (select public.my_business_ids()))
  with check (business_id in (select public.my_business_ids()));

-- v2: Branleash AI full-knowledge commands (language + multi-software chain plan)
alter table public.branleash_ai_commands
  add column if not exists language text not null default 'en',
  add column if not exists plan jsonb not null default '{}'::jsonb;
create index if not exists branleash_ai_commands_lang_idx
  on public.branleash_ai_commands(business_id, language, created_at desc);
