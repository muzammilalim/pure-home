-- Pure Home Supabase schema
-- Run this file in the Supabase dashboard: SQL Editor, New query, paste, Run.
-- Then run supabase/seed.sql to load the 9 starter articles.

-- Posts table: one row per blog article.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  excerpt text not null default '',
  body text not null default '',
  image_url text not null default '',
  image_alt text not null default '',
  read_time text not null default '5 min read',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Newsletter subscribers.
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Row Level Security: on for both tables.
alter table public.posts enable row level security;
alter table public.subscribers enable row level security;

-- Public can read published posts only.
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts for select
  using (published = true);

-- Signed-in admin users can do everything with posts.
drop policy if exists "Admins can manage posts" on public.posts;
create policy "Admins can manage posts"
  on public.posts for all
  to authenticated
  using (true)
  with check (true);

-- Anyone can subscribe to the newsletter (insert only).
drop policy if exists "Anyone can subscribe" on public.subscribers;
create policy "Anyone can subscribe"
  on public.subscribers for insert
  with check (true);

-- Signed-in admin users can read and remove subscribers.
drop policy if exists "Admins can read subscribers" on public.subscribers;
create policy "Admins can read subscribers"
  on public.subscribers for select
  to authenticated
  using (true);

drop policy if exists "Admins can delete subscribers" on public.subscribers;
create policy "Admins can delete subscribers"
  on public.subscribers for delete
  to authenticated
  using (true);
