# Pure Home

A cozy home decor, interiors and DIY blog, built with Next.js (App Router)
and Supabase. Public blog with search, room categories and a newsletter, plus
a protected admin dashboard for managing posts and subscribers.

Live site: https://pure-home-myfairyhomescom.vercel.app

## What is inside

- Public blog: homepage with featured article, trending list, search and room
  filter, article pages at `/articles/[slug]`, room pages at `/rooms/[slug]`,
  and an About page.
- Admin dashboard at `/admin`: email and password login through Supabase
  Auth, posts CRUD (create, edit, delete, publish and unpublish), subscriber
  list, and simple stats.
- Supabase tables `posts` and `subscribers` with Row Level Security. The
  public site reads published posts only; only signed-in admins can manage
  posts or see subscribers.
- Fallback content: if the Supabase env vars are missing, the public site
  serves the 9 seed articles from `src/lib/seed.js`, so the site never breaks.

## Setup (one time, in the Supabase dashboard)

1. Open the Supabase project `pure-home` at
   https://supabase.com/dashboard/project/hnjukvrgystanadqmhpd
2. SQL Editor, New query, paste `supabase/schema.sql`, Run. This creates the
   `posts` and `subscribers` tables with Row Level Security policies.
3. SQL Editor, New query, paste `supabase/seed.sql`, Run. This loads the 9
   starter articles. Safe to run twice.
4. Authentication, Users, Add user: create the admin account with an email
   and a password. That email and password are the admin login at `/admin`.
5. Project Settings, API: copy the Project URL and the `anon public` key.

## Environment variables (Vercel)

In the Vercel project, Settings, Environment Variables, set for Production:

- `NEXT_PUBLIC_SUPABASE_URL` = the Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the Supabase `anon public` key

Then redeploy. Never commit real keys: `.env.local` is gitignored, and this
repo only ships `.env.example` with placeholders.

## Local development

```bash
npm install
cp .env.example .env.local
# fill in the two values in .env.local
npm run dev
```

Open http://localhost:3000. Admin login is at http://localhost:3000/admin.

## Deploy

Pushes to the `main` branch of the GitHub repo auto-deploy to Vercel through
the linked project. A manual production deploy can be triggered from the
Vercel dashboard or with the Vercel CLI.

## Project layout

- `src/app/` Next.js pages: home, about, articles, rooms, admin, API routes
- `src/components/` shared UI: header, footer, article cards, newsletter form
- `src/lib/` Supabase clients, article data layer with seed fallback
- `supabase/` `schema.sql` (tables and RLS) and `seed.sql` (9 articles)
