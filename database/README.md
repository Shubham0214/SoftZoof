# SoftZoof Database (Supabase PostgreSQL)

This directory contains the normalized PostgreSQL schema, Row Level Security (RLS) policies, Storage bucket policies, and initial seed data for the SoftZoof website and admin platform.

## Tables

- `profiles` — Admin/editor/viewer roles linked to `auth.users`
- `categories` — Project, article, and service categories
- `technologies` — Tech stack catalog for ticker, expertise, and projects
- `projects` — Portfolio projects and case study fields
- `project_media` — Project screenshots, covers, and media assets
- `project_technologies` — Many-to-many join between `projects` and `technologies`
- `services` — Six core studio service offerings
- `team_members` — Studio founder and team member profiles
- `testimonials` — Client testimonials (only published ones appear publicly)
- `articles` — Technical insights and blog articles
- `inquiries` — Lead/project inquiry submissions (admin-only read/manage)
- `site_settings` — Singleton studio configuration
- `social_links` — Active studio social channels

## Setup Instructions

1. Create a Supabase project at [supabase.com](https://supabase.com) or run locally with the Supabase CLI:
   ```bash
   supabase start
   ```
2. Apply migrations in order:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_and_storage.sql`
3. Optionally load initial studio data:
   - `supabase/seed.sql`
4. Promote your first admin user after signing up via Supabase Auth:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE email = 'your-admin@softzoof.com';
   ```
