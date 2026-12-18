# SoftZoof — Digital Product & Software Development Studio

**Tagline:** Ideas to Impact.  
**Positioning:** We design, develop and deliver digital products that help businesses grow.

## Architecture & Folder Structure

```
SoftZoof Portfolio/
├── frontend/          # Next.js 16 App Router, TypeScript, Tailwind CSS, Radix UI, Motion
├── backend/           # @softzoof/backend: Zod schemas, Supabase clients, RBAC, rate limiting, email, repositories, Vitest tests
├── database/          # Supabase PostgreSQL migrations, RLS policies, Storage policies, and seed data
├── .env.example       # Environment variable template
└── package.json       # Root orchestration scripts
```

## Public Routes

- `/` — Homepage (14 sections: sticky nav, dark hero, primary/secondary CTAs, tech ticker, featured projects, services, about, expertise, team, process, testimonials, inquiry CTA, footer)
- `/about` — Studio philosophy and founder-led approach
- `/services` & `/services/[slug]` — Six core service categories with deliverables, approach, FAQs, and inquiry links
- `/work` & `/work/[slug]` — Filterable project portfolio (`LookBook`, `DAC-HIRRING`, `Hospital Management System`, `RestaurantOS`) and full case studies
- `/team` & `/team/[slug]` — Team directory & individual profiles
- `/process` — 5-phase development workflow
- `/insights` & `/insights/[slug]` — Technical articles & engineering notes
- `/contact` — Zod-validated project inquiry form (INR/USD budget selector, bot protection, rate limiting, Supabase persistence, Resend emails)
- `/privacy` & `/terms` — Legal policies
- `/admin` & `/admin/login` — Protected CMS & lead management dashboard

## Local Setup

1. **Install dependencies:**
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `frontend/.env.local` and fill in your Supabase URL, anon key, and service-role key (server-only).
3. **Database setup:**
   See [`database/README.md`](database/README.md) to apply `0001_initial_schema.sql`, `0002_rls_and_storage.sql`, and `seed.sql`.
4. **Run locally:**
   ```bash
   npm run dev
   ```
5. **Verify quality gates:**
   ```bash
   npm run typecheck
   npm run lint
   npm run test
   npm run build
   ```
