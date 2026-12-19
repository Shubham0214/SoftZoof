# SoftZoof — How All Services & Platform Systems Work

This document explains how every SoftZoof studio service offering and every technical backend/frontend/database service in this repository works end-to-end.

---

## 1. Studio Service Offerings (6 Core Services)

All six studio services are defined in [`database/supabase/seed.sql`](database/supabase/seed.sql) (with local fallback data in [`backend/src/data/fallback.ts`](backend/src/data/fallback.ts)), rendered on [`/services`](frontend/src/app/services/page.tsx) and [`/services/[slug]`](frontend/src/app/services/%5Bslug%5D/page.tsx), and manageable via the `/admin` dashboard.

### 1.1 Web Development (`/services/web-development`)
- **Purpose:** Custom Next.js and TypeScript web applications built with clean architecture, strong SEO, and responsive interfaces.
- **How It Works (3-Step Approach):**
  1. **Discovery & Architecture** — Define data models, user flows, and performance budgets before writing code.
  2. **Iterative Engineering** — Weekly staging builds with strict TypeScript and component-driven UI.
  3. **QA & Launch** — Cross-browser verification, Lighthouse audits, and zero-downtime rollout.
- **Deliverables:** Architecture & technical specification, responsive Next.js & TypeScript frontend, API & database integration, SEO/OpenGraph/structured data, automated testing & Vercel deployment.
- **Stack:** Next.js, TypeScript, React, Tailwind CSS, PostgreSQL, Vercel.

### 1.2 Mobile App Development (`/services/mobile-app-development`)
- **Purpose:** Cross-platform iOS and Android applications designed for real-world reliability, offline resilience, and smooth native gestures.
- **How It Works (3-Step Approach):**
  1. **Mobile UX Mapping** — Thumb-friendly navigation, offline states, and platform-native patterns.
  2. **Core Build & API Sync** — Shared TypeScript business logic paired with fast native modules.
  3. **Device Testing & Store Prep** — Physical device verification and store submission readiness.
- **Deliverables:** iOS & Android application builds, push notifications & deep linking, secure authentication & session handling, real-time booking or order sync, App Store & Play Store release support.
- **Stack:** React Native, TypeScript, Supabase, Node.js.

### 1.3 SaaS Development (`/services/saas-development`)
- **Purpose:** End-to-end multi-tenant SaaS engineering covering tenant isolation, role-based access control, billing workflows, and admin tooling.
- **How It Works (3-Step Approach):**
  1. **Product Scoping** — Isolate the core workflow that proves value quickly without over-engineering.
  2. **Multi-Tenant Foundation** — Strict row-level security, clean APIs, and modular UI components.
  3. **Launch & Iteration** — Telemetry, feedback loops, and rapid post-launch feature delivery.
- **Deliverables:** Multi-tenant PostgreSQL schema & RLS, Role-Based Access Control (RBAC), subscription & billing integration, customer & admin dashboards, usage analytics & onboarding flows.
- **Stack:** Next.js, TypeScript, Supabase, PostgreSQL, Docker.

### 1.4 UI/UX Design (`/services/ui-ux-design`)
- **Purpose:** Product design systems, wireframes, interactive prototypes, and accessible UI built for clarity and conversion.
- **How It Works (3-Step Approach):**
  1. **UX Audit & Flows** — Map every user decision point and remove unnecessary steps.
  2. **Visual System** — Define typography, spacing, contrast, and reusable states.
  3. **Interactive Validation** — Clickable prototypes tested before engineering begins.
- **Deliverables:** User flows & information architecture, wireframes & interactive Figma prototypes, design system & component tokens, responsive mobile & desktop layouts, developer-ready handoff specs.
- **Stack:** Figma, Tailwind CSS, React.

### 1.5 Backend and Cloud Development (`/services/backend-cloud-development`)
- **Purpose:** Resilient APIs, normalized PostgreSQL databases, Row Level Security, and automated cloud deployments.
- **How It Works (3-Step Approach):**
  1. **Data & Threat Modeling** — Design constraints, indexes, and access boundaries up front.
  2. **API & Migration Build** — Versioned SQL migrations, Zod validation, and automated tests.
  3. **Hardening** — Load checks, secret hygiene, and backup verification.
- **Deliverables:** Normalized PostgreSQL schema & migrations, Row Level Security (RLS) & auth guards, rate-limited REST & serverless APIs, file storage & media pipelines, CI/CD & observability setup.
- **Stack:** PostgreSQL, Supabase, Node.js, Docker, TypeScript.

### 1.6 AI and Automation (`/services/ai-automation`)
- **Purpose:** Practical AI workflows—structured data extraction, triage assistants, semantic search, and human-in-the-loop internal tools—with strict guardrails.
- **How It Works (3-Step Approach):**
  1. **Use-Case Triage** — Identify high-volume manual workflows where AI is reliable and auditable.
  2. **Pipeline & Guardrails** — Strict schema outputs (Zod/JSON), fallbacks, and latency/cost monitoring.
  3. **Evaluation & Rollout** — Test against real edge cases before exposing to end users.
- **Deliverables:** Workflow & ROI assessment, structured LLM extraction & tool-calling, vector search & knowledge retrieval, evaluation harnesses & guardrails, human-in-the-loop review dashboards.
- **Stack:** Python, TypeScript, Next.js, PostgreSQL.

---

## 2. Platform Architecture & Internal Services

### 2.1 Three-Layer Monorepo Structure
- `frontend/` — Next.js 16 App Router, TypeScript (strict), Tailwind CSS, Radix UI, Motion, Three.js / React Three Fiber.
- `backend/` — `@softzoof/backend` containing domain types, Zod validation schemas, Supabase client factories, auth guards, rate limiting, email dispatch, and data repositories.
- `database/` — Supabase PostgreSQL migrations, RLS policies, storage bucket rules, and seed SQL.

### 2.2 Public Data Service (`backend/src/repositories/public.ts`)
1. Checks `isSupabaseConfigured()` (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
2. When configured, queries Supabase using the public anon key (which enforces PostgreSQL RLS so only `is_published = true` / `is_active = true` records are readable).
3. When environment variables are absent or a query returns empty/error, gracefully falls back to [`backend/src/data/fallback.ts`](backend/src/data/fallback.ts) (with zero fabricated testimonials or placeholder team members).

### 2.3 Inquiry & Lead Management Service (`POST /api/inquiries`)
Handled by [`frontend/src/app/api/inquiries/route.ts`](frontend/src/app/api/inquiries/route.ts):
1. **IP Extraction & Hashing:** Extracts client IP (`x-forwarded-for` / `x-real-ip`) and hashes it via `hashClientIp()` (SHA-256 with salt, truncated to 24 chars).
2. **Rate Limiting:** `checkRateLimit("inquiry:" + ipHash, 5, 900)` allows up to **5 requests per 15 minutes** per IP hash. Uses Upstash Redis REST API when `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are set, otherwise falls back to a bounded in-memory bucket store.
3. **Validation:** Parses JSON against `inquirySchema` (`backend/src/validation/schemas.ts`), validating name, email, country, project type, `INR` or `USD` budget currency, budget range, timeline, description (20–4000 chars), and up to 5 reference URLs.
4. **Bot Protection:** `verifyBotProtection()` checks:
   - Hidden honeypot field (`website_hp` must be empty).
   - Minimum human form fill duration (`form_started_at` must be at least 1,500 ms ago).
   - Optional Cloudflare Turnstile token verification if `TURNSTILE_SECRET_KEY` is configured.
5. **Persistence:** `createInquiryRecord()` inserts the inquiry into `public.inquiries` with `status = 'new'` using the server-only `createAdminSupabaseClient()` (`SUPABASE_SERVICE_ROLE_KEY`).
6. **Email Dispatch:** `dispatchInquiryEmails()` sends both a studio notification email and a prospect confirmation email via the Resend REST API (`RESEND_API_KEY`), or logs a structured summary if `RESEND_API_KEY` is not set.

### 2.4 Authentication & Admin CMS Service (`/admin` & `/api/admin/[resource]`)
1. **Sign-In:** [`/admin/login`](frontend/src/app/admin/login/page.tsx) authenticates via Supabase Auth `signInWithPassword` using the browser anon client.
2. **Server-Side RBAC Guard:** [`frontend/src/app/admin/page.tsx`](frontend/src/app/admin/page.tsx) and [`frontend/src/app/api/admin/[resource]/route.ts`](frontend/src/app/api/admin/%5Bresource%5D/route.ts) call `requireAdmin(cookieStore)` from [`backend/src/lib/auth.ts`](backend/src/lib/auth.ts), which:
   - Reads the authenticated user from Supabase SSR cookies.
   - Queries `public.profiles` and verifies `profile.role === 'admin'`.
   - Throws `AuthError(401)` if unauthenticated or `AuthError(403)` if not an admin.
3. **CRUD & Media Operations:**
   - `GET /api/admin/[resource]` reads `overview`, `projects`, `services`, `team`, `technologies`, `testimonials`, `articles`, `inquiries`, `settings`, or `media` (lists files in the `portfolio-media` Supabase Storage bucket).
   - `POST /api/admin/[resource]` validates payloads with Zod schemas and upserts records (or uploads files to `portfolio-media`).
   - `DELETE /api/admin/[resource]?id=...` deletes records or removes files from `portfolio-media`.

### 2.5 Database & Row Level Security (`database/supabase/migrations/`)
- [`0001_initial_schema.sql`](database/supabase/migrations/0001_initial_schema.sql) defines 13 normalized tables (`profiles`, `categories`, `technologies`, `projects`, `project_media`, `project_technologies`, `services`, `team_members`, `testimonials`, `articles`, `inquiries`, `site_settings`, `social_links`), `handle_updated_at()` triggers, `handle_new_user()` auth trigger, and `is_admin()`.
- [`0002_rls_and_storage.sql`](database/supabase/migrations/0002_rls_and_storage.sql) enables RLS on all 13 tables, restricts public `SELECT` to published/active content, restricts all writes to `public.is_admin()`, and configures the `portfolio-media` storage bucket (10 MiB limit, images/videos).

### 2.6 Interactive Homepage Modules
- **3D Product Ecosystem (`Hero3DEcosystem`):** Lazy-loaded (`ssr: false`) React Three Fiber `<Canvas>` in [`hero-3d-canvas.tsx`](frontend/src/components/home/hero-3d-canvas.tsx) and [`hero-3d-ecosystem.tsx`](frontend/src/components/home/hero-3d-ecosystem.tsx) with pointer-responsive rotation and automatic static fallback on mobile or `prefers-reduced-motion`.
- **3D About Cluster (`About3DComposition`):** Lazy-loaded modular 3D cluster in [`about-3d-canvas.tsx`](frontend/src/components/home/about-3d-canvas.tsx) and [`about-3d-wrapper.tsx`](frontend/src/components/home/about-3d-wrapper.tsx).
- **Interactive Process Timeline (`InteractiveProcessTimeline`):** 6-phase interactive selector (`Discover`, `Define`, `Design`, `Develop`, `Validate`, `Deliver`) in [`interactive-timeline.tsx`](frontend/src/components/home/interactive-timeline.tsx).
- **AI Project Consultant (`ProjectConsultant`):** Interactive scope, timeline, and `USD`/`INR` estimate calculator in [`project-consultant.tsx`](frontend/src/components/home/project-consultant.tsx) linking directly into `/contact`.
- **FAQ Accordion (`FaqAccordion`):** Accessible Radix UI accordion in [`faq-accordion.tsx`](frontend/src/components/home/faq-accordion.tsx).
