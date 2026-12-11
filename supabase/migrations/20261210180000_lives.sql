create table public.lives (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  path smallint[] not null default '{}',
  ending_id text,
  initials text check (char_length(initials) <= 4),
  finished boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint path_len check (coalesce(array_length(path, 1), 0) <= 10)
);

create index lives_created_at_idx on public.lives (created_at);

alter table public.lives enable row level security;

create policy "lives are public" on public.lives
  for select using (true);

create policy "insert own life" on public.lives
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "update own life" on public.lives
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger lives_touch before update on public.lives
  for each row execute function public.touch_updated_at();

alter publication supabase_realtime add table public.lives;
