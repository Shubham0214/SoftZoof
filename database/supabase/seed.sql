-- ============================================================================
-- SoftZoof Portfolio & Studio Platform — Seed Data
-- Note: Zero fabricated testimonials, zero invented metrics, zero placeholder
-- people. Initial projects reflect the 4 SoftZoof studio candidates.
-- ============================================================================

-- 1. Site Settings
INSERT INTO public.site_settings (
  id,
  studio_name,
  tagline,
  positioning,
  contact_email,
  location,
  timezone,
  availability_status,
  hero_headline,
  hero_subheadline,
  footer_copyright
) VALUES (
  1,
  'SoftZoof',
  'Ideas to Impact.',
  'We design, develop and deliver digital products that help businesses grow.',
  'hello@softzoof.com',
  'India · Serving Clients Worldwide',
  'IST (UTC+5:30)',
  'Accepting new product & engineering engagements',
  'Ideas to Impact.',
  'We design, develop and deliver digital products that help businesses grow.',
  '© SoftZoof. All rights reserved.'
) ON CONFLICT (id) DO NOTHING;

-- 2. Social Links
INSERT INTO public.social_links (platform, label, url, icon_name, is_active, sort_order) VALUES
  ('GitHub', 'GitHub', 'https://github.com/softzoof', 'Github', true, 1),
  ('LinkedIn', 'LinkedIn', 'https://linkedin.com/company/softzoof', 'Linkedin', true, 2),
  ('X', 'X / Twitter', 'https://x.com/softzoof', 'Twitter', true, 3)
ON CONFLICT DO NOTHING;

-- 3. Categories
INSERT INTO public.categories (name, slug, type, description, sort_order) VALUES
  ('Web Applications', 'web-applications', 'project', 'Full-stack web platforms and portals', 1),
  ('Mobile Applications', 'mobile-applications', 'project', 'Cross-platform and native mobile apps', 2),
  ('SaaS', 'saas', 'project', 'Multi-tenant cloud software products', 3),
  ('Enterprise Software', 'enterprise-software', 'project', 'Operational and internal business systems', 4),
  ('UI/UX', 'ui-ux', 'project', 'Product design systems and user research', 5),
  ('AI & Automation', 'ai-automation', 'project', 'Intelligent workflows and LLM integrations', 6),
  ('Engineering', 'engineering', 'article', 'System architecture, TypeScript, and performance', 1),
  ('Product Design', 'product-design', 'article', 'UI/UX craft, accessibility, and design systems', 2)
ON CONFLICT (slug) DO NOTHING;

-- 4. Technologies
INSERT INTO public.technologies (name, slug, category, icon_name, is_featured, sort_order) VALUES
  ('Next.js', 'nextjs', 'frontend', 'Layers', true, 1),
  ('TypeScript', 'typescript', 'frontend', 'FileCode2', true, 2),
  ('React', 'react', 'frontend', 'Atom', true, 3),
  ('Tailwind CSS', 'tailwind-css', 'frontend', 'Palette', true, 4),
  ('Node.js', 'nodejs', 'backend', 'Server', true, 5),
  ('PostgreSQL', 'postgresql', 'database', 'Database', true, 6),
  ('Supabase', 'supabase', 'cloud', 'Zap', true, 7),
  ('React Native', 'react-native', 'mobile', 'Smartphone', true, 8),
  ('Python', 'python', 'ai', 'Cpu', true, 9),
  ('Docker', 'docker', 'devops', 'Box', true, 10),
  ('Figma', 'figma', 'design', 'PenTool', true, 11),
  ('Vercel', 'vercel', 'cloud', 'Globe', true, 12)
ON CONFLICT (slug) DO NOTHING;

-- 5. Services (6 Core Categories)
INSERT INTO public.services (
  title, slug, tagline, short_description, description, icon_name,
  deliverables, approach, faqs, technologies, is_published, sort_order
) VALUES
(
  'Web Development',
  'web-development',
  'High-performance web applications engineered for conversion and scale.',
  'Custom Next.js and TypeScript web applications built with clean architecture, strong SEO, and responsive interfaces.',
  'We build production-grade web applications using Next.js App Router, TypeScript, and PostgreSQL. From marketing platforms to complex customer portals, every build prioritizes Core Web Vitals, accessibility, and maintainable code.',
  'Globe',
  '["Architecture & technical specification","Responsive Next.js & TypeScript frontend","API & database integration","SEO, OpenGraph, and structured data","Automated testing & Vercel deployment"]'::jsonb,
  '[{"step":"01","title":"Discovery & Architecture","detail":"Define data models, user flows, and performance budgets before writing code."},{"step":"02","title":"Iterative Engineering","detail":"Weekly staging builds with strict TypeScript and component-driven UI."},{"step":"03","title":"QA & Launch","detail":"Cross-browser verification, Lighthouse audits, and zero-downtime rollout."}]'::jsonb,
  '[{"q":"How long does a custom web application take?","a":"Focused marketing or MVP web apps typically ship in 4–8 weeks; full-scale portals take 8–16 weeks depending on integrations."},{"q":"Do we own the source code?","a":"Yes. You receive full ownership of the repository, documentation, and deployment configuration."}]'::jsonb,
  '["Next.js","TypeScript","React","Tailwind CSS","PostgreSQL","Vercel"]'::jsonb,
  true, 1
),
(
  'Mobile App Development',
  'mobile-app-development',
  'Intuitive iOS and Android experiences with shared velocity.',
  'Cross-platform mobile applications designed for real-world reliability, offline resilience, and smooth native gestures.',
  'We craft mobile applications for startups and service businesses using React Native and modern API backends, ensuring consistent UX across iOS and Android without maintaining fragmented codebases.',
  'Smartphone',
  '["iOS & Android application builds","Push notifications & deep linking","Secure authentication & session handling","Real-time booking or order sync","App Store & Play Store release support"]'::jsonb,
  '[{"step":"01","title":"Mobile UX Mapping","detail":"Thumb-friendly navigation, offline states, and platform-native patterns."},{"step":"02","title":"Core Build & API Sync","detail":"Shared TypeScript business logic paired with fast native modules."},{"step":"03","title":"Device Testing & Store Prep","detail":"Physical device verification and store submission readiness."}]'::jsonb,
  '[{"q":"Do you build for both iOS and Android?","a":"Yes, using React Native we target both platforms from a unified codebase while preserving native performance."}]'::jsonb,
  '["React Native","TypeScript","Supabase","Node.js"]'::jsonb,
  true, 2
),
(
  'SaaS Development',
  'saas-development',
  'Multi-tenant software products built from MVP to recurring revenue.',
  'End-to-end SaaS engineering covering multi-tenancy, role-based access control, billing workflows, and admin tooling.',
  'We partner with founders to turn domain expertise into reliable SaaS platforms. Our builds include tenant isolation, subscription readiness, audit-friendly data schemas, and clean operator dashboards.',
  'Layers',
  '["Multi-tenant PostgreSQL schema & RLS","Role-based access control (RBAC)","Subscription & billing integration","Customer & admin dashboards","Usage analytics & onboarding flows"]'::jsonb,
  '[{"step":"01","title":"Product Scoping","detail":"Isolate the core workflow that proves value quickly without over-engineering."},{"step":"02","title":"Multi-Tenant Foundation","detail":"Strict row-level security, clean APIs, and modular UI components."},{"step":"03","title":"Launch & Iteration","detail":"Telemetry, feedback loops, and rapid post-launch feature delivery."}]'::jsonb,
  '[{"q":"Can you take an existing prototype to production?","a":"Yes. We regularly audit, refactor, and harden early prototypes into multi-tenant production SaaS systems."}]'::jsonb,
  '["Next.js","TypeScript","Supabase","PostgreSQL","Docker"]'::jsonb,
  true, 3
),
(
  'UI/UX Design',
  'ui-ux-design',
  'Interfaces that earn trust and reduce friction on every screen.',
  'Product design systems, wireframes, interactive prototypes, and accessible UI built for clarity and conversion.',
  'Good design is structural, not decorative. We design clear information hierarchies, reusable component libraries, and WCAG-conscious interfaces that translate directly into clean frontend code.',
  'PenTool',
  '["User flows & information architecture","Wireframes & interactive Figma prototypes","Design system & component tokens","Responsive mobile & desktop layouts","Developer-ready handoff specs"]'::jsonb,
  '[{"step":"01","title":"UX Audit & Flows","detail":"Map every user decision point and remove unnecessary steps."},{"step":"02","title":"Visual System","detail":"Define typography, spacing, contrast, and reusable states."},{"step":"03","title":"Interactive Validation","detail":"Clickable prototypes tested before engineering begins."}]'::jsonb,
  '[{"q":"Can we engage SoftZoof for design only?","a":"Yes, we deliver standalone Figma design systems and prototypes, or pair design directly with our engineering team."}]'::jsonb,
  '["Figma","Tailwind CSS","React"]'::jsonb,
  true, 4
),
(
  'Backend and Cloud Development',
  'backend-cloud-development',
  'Resilient APIs, normalized databases, and secure cloud infrastructure.',
  'PostgreSQL architecture, Row Level Security, REST/RPC APIs, background jobs, and automated cloud deployments.',
  'We engineer backends that stay predictable under load. From normalized Supabase/PostgreSQL schemas and strict RLS policies to rate-limited APIs and storage pipelines, security and data integrity come first.',
  'Server',
  '["Normalized PostgreSQL schema & migrations","Row Level Security (RLS) & auth guards","Rate-limited REST & serverless APIs","File storage & media pipelines","CI/CD & observability setup"]'::jsonb,
  '[{"step":"01","title":"Data & Threat Modeling","detail":"Design constraints, indexes, and access boundaries up front."},{"step":"02","title":"API & Migration Build","detail":"Versioned SQL migrations, Zod validation, and automated tests."},{"step":"03","title":"Hardening","detail":"Load checks, secret hygiene, and backup verification."}]'::jsonb,
  '[{"q":"Do you work with existing cloud providers?","a":"Yes. While Supabase and Vercel are our default stack for speed, we also deploy on AWS, Docker, and self-hosted PostgreSQL."}]'::jsonb,
  '["PostgreSQL","Supabase","Node.js","Docker","TypeScript"]'::jsonb,
  true, 5
),
(
  'AI and Automation',
  'ai-automation',
  'Practical AI workflows that save operational hours.',
  'LLM-powered assistants, document extraction, workflow automation, and human-in-the-loop internal tools.',
  'We integrate AI where it creates measurable operational leverage—structured data extraction, triage assistants, semantic search, and automated reporting—with strict guardrails and cost controls.',
  'Sparkles',
  '["Workflow & ROI assessment","Structured LLM extraction & tool-calling","Vector search & knowledge retrieval","Evaluation harnesses & guardrails","Human-in-the-loop review dashboards"]'::jsonb,
  '[{"step":"01","title":"Use-Case Triage","detail":"Identify high-volume manual workflows where AI is reliable and auditable."},{"step":"02","title":"Pipeline & Guardrails","detail":"Strict schema outputs, fallbacks, and latency/cost monitoring."},{"step":"03","title":"Evaluation & Rollout","detail":"Test against real edge cases before exposing to end users."}]'::jsonb,
  '[{"q":"How do you prevent hallucinations in business workflows?","a":"We constrain outputs with Zod/JSON schemas, ground responses in retrieved records, and keep human approval on high-stakes actions."}]'::jsonb,
  '["Python","TypeScript","Next.js","PostgreSQL"]'::jsonb,
  true, 6
)
ON CONFLICT (slug) DO NOTHING;

-- 6. Initial 4 Portfolio Projects (Honest status & zero fabricated metrics)
INSERT INTO public.projects (
  title, slug, tagline, short_description, industry, project_type, status,
  is_published, is_featured, sort_order, live_url, overview, problem, objectives, solution,
  research, ux_ui, architecture, features, challenges, solutions_implemented,
  team_contributions, verified_outcomes
) VALUES
(
  'LookBook',
  'lookbook',
  'End-to-end salon discovery, service booking, and appointment management ecosystem.',
  'A dual-sided salon booking platform connecting customers with verified salons, stylists, and real-time slot availability.',
  'Beauty & Wellness',
  'Mobile Applications',
  'Live',
  true, true, 1,
  'https://play.google.com/store/apps/details?id=com.lookbook.app',
  'LookBook is a digital ecosystem designed for modern salons and their clients, unifying service discovery, stylist selection, slot booking, and salon schedule management.',
  'Independent salons frequently rely on phone calls and fragmented messaging apps to manage bookings, leading to double-bookings, missed appointments, and poor discoverability for new clients.',
  'Create a fast, mobile-first booking flow for clients while giving salon owners a clear daily calendar, service catalog, and staff availability dashboard.',
  'We designed and engineered a unified booking architecture with real-time slot locking, service duration calculation, and separate customer and salon operator workflows.',
  'Mapped typical salon booking journeys across haircuts, grooming, and multi-service packages to minimize steps from discovery to confirmed slot.',
  'High-contrast editorial cards for salon portfolios paired with a three-step booking drawer optimized for one-handed mobile use.',
  'Modular frontend backed by PostgreSQL relational scheduling tables, conflict-free slot queries, and role-separated access control.',
  '["Service & stylist catalog","Real-time slot availability","Multi-service duration calculation","Salon operator schedule board","Booking status notifications"]'::jsonb,
  'Handling overlapping service durations across multiple stylists without race conditions during peak hours.',
  'Implemented transactional slot reservation checks and deterministic availability windows per stylist.',
  '[{"role":"Product Architecture & Full-Stack Engineering","area":"Core booking engine, schema design, and responsive UI"}]'::jsonb,
  '["Unified customer booking and salon management into a single coherent data model (currently in active development)."]'::jsonb
),
(
  'DAC-HIRRING',
  'dac-hirring',
  'Specialized healthcare recruitment and candidate CRM platform.',
  'A domain-focused hiring and candidate pipeline platform built for healthcare organizations and medical staffing teams.',
  'Healthcare & Staffing',
  'Web Applications',
  'Prototype',
  true, true, 2,
  NULL,
  'DAC-HIRRING streamlines how healthcare clinics and staffing coordinators source, screen, and track medical professionals across specialized roles.',
  'Generic applicant tracking systems lack healthcare-specific credentialing fields, shift preferences, and compliance document tracking.',
  'Deliver a structured candidate CRM with fast filtering by specialty, license status, and pipeline stage.',
  'Built a clean recruitment workspace featuring role-based pipelines, structured candidate profiles, and quick status transitions.',
  'Analyzed healthcare recruiter workflows to prioritize credential verification visibility and rapid candidate shortlisting.',
  'Dense yet scannable table and kanban views with keyboard-friendly filtering and clear status indicators.',
  'TypeScript web application with normalized candidate, credential, and stage-history tables protected by role-based access.',
  '["Healthcare-specific candidate profiles","Multi-stage recruitment pipeline","Specialty & credential filtering","Recruiter notes & activity log","Role-based team access"]'::jsonb,
  'Balancing rich compliance metadata with fast daily recruiter triage speed.',
  'Designed progressive disclosure drawers so recruiters scan key credentials in the list and inspect full documents on demand.',
  '[{"role":"Product Design & Full-Stack Prototype","area":"CRM data modeling, pipeline UI, and validation layer"}]'::jsonb,
  '["Completed functional prototype validating end-to-end healthcare candidate pipeline workflows."]'::jsonb
),
(
  'Hospital Management System',
  'hospital-management-system',
  'Integrated clinical and operational software for hospital workflows.',
  'Comprehensive hospital operations software covering patient registration, OPD/IPD coordination, billing, and department workflows.',
  'Healthcare Operations',
  'Enterprise Software',
  'In Development',
  true, true, 3,
  NULL,
  'An operational software suite built to unify front-desk registration, doctor consultations, pharmacy/lab coordination, and billing within a single reliable system.',
  'Many mid-sized clinics and hospitals operate with disconnected spreadsheets and legacy desktop tools, causing delays at reception and fragmented patient records.',
  'Provide a dependable, role-based web system with clear audit trails, fast patient lookup, and structured clinical handoffs.',
  'Architected a modular enterprise web platform with strict role separation for reception, doctors, lab staff, and administrators.',
  'Shadowed clinical reception and billing desks to eliminate repetitive data entry during peak OPD hours.',
  'Clarity-first clinical interface with high-contrast typography, minimal visual noise, and keyboard-navigable forms.',
  'Normalized PostgreSQL schema with strict foreign-key integrity, audit timestamps, and role-scoped API endpoints.',
  '["Patient registration & UHID lookup","OPD appointment queue","Departmental handoff workflows","Structured billing & invoices","Role-based staff permissions"]'::jsonb,
  'Ensuring strict data isolation between administrative, clinical, and billing roles without slowing down reception.',
  'Implemented granular permission guards and streamlined single-screen patient intake forms.',
  '[{"role":"System Architecture & Engineering","area":"Database normalization, RBAC, and operational modules"}]'::jsonb,
  '["Core patient intake, queue, and billing modules engineered and undergoing iterative clinical workflow testing."]'::jsonb
),
(
  'RestaurantOS',
  'restaurantos',
  'Multi-tenant restaurant management and QR ordering SaaS.',
  'A cloud SaaS platform enabling restaurants to manage digital menus, QR table ordering, kitchen tickets, and daily operations.',
  'Hospitality & Food Tech',
  'SaaS',
  'In Development',
  true, true, 4,
  NULL,
  'RestaurantOS brings contactless QR table ordering, live kitchen order display, and menu management together in a lightweight multi-tenant SaaS.',
  'Restaurants often pay high commission fees to third-party aggregators or struggle with clunky POS add-ons for simple dine-in QR ordering.',
  'Build a fast, zero-app-download QR ordering experience for diners paired with an instant kitchen and floor management dashboard.',
  'Engineered a multi-tenant SaaS architecture where each restaurant gets isolated menus, table QR codes, and real-time order status updates.',
  'Studied dine-in ordering friction to ensure diners can browse categories, customize items, and place orders in under 30 seconds.',
  'Clean mobile menu cards with dietary tags for diners, paired with high-contrast dark-mode kitchen ticket views for staff.',
  'Multi-tenant PostgreSQL schema with tenant-scoped Row Level Security, real-time order state transitions, and responsive Next.js storefront.',
  '["Dynamic QR code table ordering","Real-time kitchen ticket board","Instant menu & availability editor","Multi-tenant restaurant isolation","Order status tracking for diners"]'::jsonb,
  'Keeping menu updates and table order states synchronized across diner devices and kitchen screens.',
  'Structured deterministic order state machines and lightweight polling/realtime subscriptions.',
  '[{"role":"SaaS Architecture & Full-Stack Build","area":"Multi-tenant schema, QR ordering flow, and KDS interface"}]'::jsonb,
  '["Multi-tenant menu, QR table routing, and kitchen ticket workflows implemented in active development."]'::jsonb
),
(
  'TypeSprint — Typing Master',
  'typing-master',
  'Real-time multilingual typing speed, code practice, and accuracy platform.',
  'A high-precision typing benchmark and practice web app supporting English, Hindi, and Urdu alongside code snippets, custom texts, and live WPM/accuracy telemetry.',
  'EdTech & Productivity',
  'Web Applications',
  'Live',
  true, true, 5,
  NULL,
  'TypeSprint (Typing Master) is a distraction-free typing speed test and skill-building platform engineered for students, exam aspirants, and software developers.',
  'Most online typing tools are cluttered with ads, lack regional language support (such as Hindi and Urdu), and do not offer structured code-typing or difficulty modes.',
  'Deliver sub-frame keystroke responsiveness, real-time WPM and accuracy calculation, multilingual script support, and dedicated Code, Quote, Words, and Numbers modes.',
  'Built a Next.js and TypeScript web application with zero-lag keystroke tracking, configurable durations (15s–120s), difficulty tiers, and custom practice sessions.',
  'Evaluated common typing test friction points including cursor lag, harsh error feedback, and poor keyboard ergonomics guidance.',
  'High-contrast dark focus mode with crisp monospace typography, live caret tracking, and minimal top-level controls.',
  'Client-side keystroke state engine paired with Next.js App Router, TypeScript strict mode, and Supabase authentication.',
  '["Multilingual support (English, Hindi, Urdu)","Time, Words, Quote, Code & Numbers modes","Real-time WPM & accuracy telemetry","Beginner, Intermediate & Advanced difficulty tiers","Custom text practice & virtual keyboard toggle"]'::jsonb,
  'Maintaining accurate WPM, character-level error tracking, and smooth caret movement across both LTR and RTL scripts.',
  'Normalized keystroke buffer comparisons per grapheme cluster and isolated directionality per language mode.',
  '[{"role":"Product Design & Full-Stack Engineering","area":"Keystroke engine, multilingual UI, and Next.js build"}]'::jsonb,
  '["Shipped responsive typing benchmark and multilingual practice modes in a clean, ad-free interface."]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;

-- Link technologies to projects
INSERT INTO public.project_technologies (project_id, technology_id)
SELECT p.id, t.id
FROM public.projects p
JOIN public.technologies t ON (
  (p.slug = 'lookbook' AND t.slug IN ('react-native', 'typescript', 'nodejs', 'postgresql', 'supabase')) OR
  (p.slug = 'dac-hirring' AND t.slug IN ('nextjs', 'typescript', 'react', 'tailwind-css', 'postgresql', 'supabase')) OR
  (p.slug = 'hospital-management-system' AND t.slug IN ('nextjs', 'typescript', 'postgresql', 'nodejs', 'docker')) OR
  (p.slug = 'restaurantos' AND t.slug IN ('nextjs', 'typescript', 'tailwind-css', 'supabase', 'postgresql', 'vercel')) OR
  (p.slug = 'typing-master' AND t.slug IN ('nextjs', 'typescript', 'react', 'tailwind-css', 'supabase', 'vercel'))
)
ON CONFLICT DO NOTHING;

-- 7. Initial Engineering Insights (Articles)
INSERT INTO public.articles (
  title, slug, excerpt, content, tags, reading_time_minutes, is_published, is_featured, published_at
) VALUES
(
  'Designing Multi-Tenant SaaS Schemas with PostgreSQL Row Level Security',
  'multi-tenant-saas-postgresql-rls',
  'How we structure tenant isolation, indexes, and RLS policies so application bugs never leak cross-tenant data.',
  '## Why Database-Level Isolation Matters\n\nApplication-level `WHERE tenant_id = ?` filters are easy to forget in a new endpoint or background script. By enforcing Row Level Security (RLS) directly in PostgreSQL, the database itself becomes the final boundary.\n\n## Core Patterns We Use at SoftZoof\n\n1. **Explicit Membership Tables**: Map `auth.uid()` to `tenant_id` and `role` via an indexed membership table.\n2. **Security Definer Helpers**: Encapsulate role checks in stable SQL functions so policies stay readable and fast.\n3. **Index Everything Policies Touch**: Every column referenced in an RLS `USING` clause needs a supporting B-tree index to avoid sequential scans.\n\n## Testing Policies\n\nWe pair migrations with automated integration checks that verify unauthenticated, viewer, and admin roles against every table.',
  '["PostgreSQL","Supabase","SaaS","Security"]'::jsonb,
  5,
  true,
  true,
  timezone('utc'::text, now())
),
(
  'From Prototype to Production: Our Engineering Checklist for Early-Stage Founders',
  'prototype-to-production-engineering-checklist',
  'What separates a fragile demo from software that real customers can depend on every day.',
  '## Speed Without Structural Debt\n\nEarly-stage products need fast iteration, but skipping input validation, error boundaries, and database constraints slows teams down within weeks.\n\n## The Five Pillars\n\n- **Strict TypeScript & Zod**: Validate at every boundary—forms, API routes, and webhooks.\n- **Normalized Schemas**: Foreign keys and check constraints prevent silent data corruption.\n- **Accessible UI Primitives**: Keyboard navigation and contrast from day one.\n- **Observability**: Structured error logs and health checks before launch.\n- **Clean Deployment**: Reproducible builds with environment separation.',
  '["Engineering","TypeScript","Next.js","Startups"]'::jsonb,
  4,
  true,
  false,
  timezone('utc'::text, now())
)
ON CONFLICT (slug) DO NOTHING;
