-- Run this in your Supabase SQL Editor
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null unique,
  phone text not null,
  state text not null,
  city text not null,
  startup_name text,
  social_handle text,
  website text,
  reference_id text not null unique,
  waitlist_position bigint,
  created_at timestamptz not null default now()
);

alter table public.waitlist
add column if not exists website text;

alter table public.waitlist
add column if not exists waitlist_position bigint;

alter table public.waitlist
add column if not exists referral_code text;

alter table public.waitlist
add column if not exists referred_by text;

alter table public.waitlist
add column if not exists referral_count integer not null default 0;

update public.waitlist
set referral_code = reference_id
where referral_code is null
  and reference_id is not null;

with ranked as (
  select id, row_number() over (order by created_at asc, id asc) + 9 as position
  from public.waitlist
)
update public.waitlist w
set waitlist_position = ranked.position
from ranked
where w.id = ranked.id
  and w.waitlist_position is null;

create unique index if not exists waitlist_waitlist_position_uidx on public.waitlist (waitlist_position);
create unique index if not exists waitlist_referral_code_uidx on public.waitlist (referral_code);
create index if not exists waitlist_referred_by_idx on public.waitlist (referred_by);

-- Optional: basic index for sorting/filtering by newest
create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

-- RLS setup for API submissions with anon/publishable key
alter table public.waitlist enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.waitlist to anon, authenticated;
grant select on table public.waitlist to anon, authenticated;
grant update on table public.waitlist to anon, authenticated;
grant usage, select on sequence public.waitlist_id_seq to anon, authenticated;

-- Allow inserts from anon/authenticated clients (for waitlist signup)
do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'waitlist'
      and policyname = 'waitlist_insert_public'
  ) then
    create policy "waitlist_insert_public"
    on public.waitlist
    for insert
    to anon, authenticated
    with check (true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'waitlist'
      and policyname = 'waitlist_update_public'
  ) then
    create policy "waitlist_update_public"
    on public.waitlist
    for update
    to anon, authenticated
    using (true)
    with check (true);
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'waitlist'
      and policyname = 'waitlist_select_public'
  ) then
    create policy "waitlist_select_public"
    on public.waitlist
    for select
    to anon, authenticated
    using (true);
  end if;
end
$$;
