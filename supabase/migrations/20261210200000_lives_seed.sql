-- Per-life seed: picks which written variant of each scene this life sees,
-- so every scene in the content can appear (paths alone are too few early on).
alter table public.lives
  add column seed integer not null default floor(random() * 2147483647)::integer;
