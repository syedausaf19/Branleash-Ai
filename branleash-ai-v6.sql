-- Branleash AI v6 — trial abuse band: trial dobara start/extend nahi hoga.
-- Run ONCE in Supabase > SQL Editor. Safe to re-run. No data deleted.
-- Requires branleash-ai-v2.sql pehle run ho.
create or replace function public.branleash_pack_trial_guard()
returns trigger language plpgsql as $$
begin
  if tg_op = 'UPDATE' and old.status = 'trial' and new.status = 'trial' then
    -- trial extend karna mana hai: expiry peeche nahi, aage bhi nahi
    if new.expires_at is distinct from old.expires_at then
      raise exception 'Trial already used — trial dobara start nahi hota';
    end if;
  end if;
  if new.status = 'active' and coalesce(current_setting('request.jwt.claim.role', true),'') <> 'service_role' then
    raise exception 'Paid activation sirf payment webhook se hota hai';
  end if;
  return new;
end $$;
drop trigger if exists branleash_pack_trial_guard on public.branleash_pack_subscriptions;
create trigger branleash_pack_trial_guard
  before insert or update on public.branleash_pack_subscriptions
  for each row execute function public.branleash_pack_trial_guard();
