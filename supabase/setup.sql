-- Kühlschrank-Koch: neue Tabellen neben dem Familienkalender.
-- Im Supabase SQL Editor ausführen. Mehrfaches Ausführen schadet nicht.
-- Vorhandene Kalendertabellen werden nicht verändert.
begin;

create table if not exists public.kitchen_items (
  id uuid primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  name text not null check (length(btrim(name)) between 1 and 160),
  compartment text not null check (compartment in ('milch','wurst','glas','gemuese','vorrat','obst')),
  unsure boolean not null default false,
  use_soon boolean not null default false,
  created_at timestamptz not null default clock_timestamp()
);
create table if not exists public.kitchen_docs (
  family_id uuid not null references public.families(id) on delete cascade,
  key text not null check (key in ('vorlieben','vorschlaege')),
  data jsonb not null check (jsonb_typeof(data) = 'object' and length(data::text) < 200000),
  primary key (family_id, key)
);
create table if not exists public.kitchen_recipes (
  id uuid primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  recipe jsonb not null check (jsonb_typeof(recipe) = 'object' and length(recipe::text) < 60000),
  cooked_at timestamptz not null default now(),
  liked boolean
);
-- KI-Kosten je Monat. Nur die Server-Funktion darf hier lesen und schreiben.
create table if not exists public.kitchen_ai_usage (
  family_id uuid not null references public.families(id) on delete cascade,
  month text not null,
  usd numeric(10,5) not null default 0,
  primary key (family_id, month)
);
create index if not exists kitchen_items_family_idx on public.kitchen_items(family_id);
create index if not exists kitchen_recipes_family_idx on public.kitchen_recipes(family_id, cooked_at desc);

alter table public.kitchen_ai_usage enable row level security;
revoke all on public.kitchen_ai_usage from anon, authenticated;
grant all on public.kitchen_ai_usage to service_role;

do $$
declare t text;
begin
  foreach t in array array['kitchen_items','kitchen_docs','kitchen_recipes'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('drop policy if exists %I on public.%I', t || '_family', t);
    execute format('create policy %1$I on public.%2$I for all to authenticated
      using (exists (select 1 from public.family_members m where m.family_id = %2$I.family_id and m.user_id = (select auth.uid())))
      with check (exists (select 1 from public.family_members m where m.family_id = %2$I.family_id and m.user_id = (select auth.uid())))',
      t || '_family', t);
    if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
      and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;

-- Bucht Kosten und prüft dabei das Monatslimit in einem Schritt, auch wenn zwei Handys gleichzeitig fragen.
create or replace function public.kitchen_ai_reserve(p_family uuid, p_month text, p_usd numeric, p_limit numeric)
returns boolean language plpgsql set search_path = '' as $$
begin
  insert into public.kitchen_ai_usage(family_id, month) values (p_family, p_month) on conflict do nothing;
  update public.kitchen_ai_usage set usd = usd + p_usd
    where family_id = p_family and month = p_month and usd + p_usd <= p_limit;
  return found;
end $$;
create or replace function public.kitchen_ai_settle(p_family uuid, p_month text, p_delta numeric)
returns void language sql set search_path = '' as $$
  update public.kitchen_ai_usage set usd = greatest(0, usd + p_delta) where family_id = p_family and month = p_month;
$$;
revoke all on function public.kitchen_ai_reserve(uuid,text,numeric,numeric) from public, anon, authenticated;
revoke all on function public.kitchen_ai_settle(uuid,text,numeric) from public, anon, authenticated;
grant execute on function public.kitchen_ai_reserve(uuid,text,numeric,numeric) to service_role;
grant execute on function public.kitchen_ai_settle(uuid,text,numeric) to service_role;

commit;
