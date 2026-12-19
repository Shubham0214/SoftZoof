import type {
  Article,
  Project,
  Service,
  SiteSettings,
  SocialLink,
  TeamMember,
  Technology,
  Testimonial,
} from "../types/domain";

const NOW = "2026-01-01T00:00:00.000Z";

export const FALLBACK_SITE_SETTINGS: SiteSettings = {
  id: 1,
  studio_name: "SoftZoof",
  tagline: "Ideas to Impact.",
  positioning:
    "We design, develop and deliver digital products that help businesses grow.",
  contact_email: "hello@softzoof.com",
  phone: null,
  location: "India · Serving Clients Worldwide",
  timezone: "IST (UTC+5:30)",
  availability_status: "Accepting new product & engineering engagements",
  hero_headline: "Ideas to Impact.",
  hero_subheadline:
    "We design, develop and deliver digital products that help businesses grow.",
  footer_copyright: "© SoftZoof. All rights reserved.",
  seo_title_template: "%s | SoftZoof",
  seo_default_description:
    "SoftZoof is a founder-led digital product and software development studio building web applications, mobile apps, SaaS platforms, and AI systems.",
  updated_at: NOW,
};

export const FALLBACK_SOCIAL_LINKS: SocialLink[] = [
  {
    id: "soc-1",
    platform: "GitHub",
    label: "GitHub",
    url: "https://github.com/softzoof",
    icon_name: "Github",
    is_active: true,
    sort_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "soc-2",
    platform: "LinkedIn",
    label: "LinkedIn",
    url: "https://linkedin.com/company/softzoof",
    icon_name: "Linkedin",
    is_active: true,
    sort_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "soc-3",
    platform: "X",
    label: "X / Twitter",
    url: "https://x.com/softzoof",
    icon_name: "Twitter",
    is_active: true,
    sort_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const FALLBACK_TECHNOLOGIES: Technology[] = [
  { id: "t-1", name: "Next.js", slug: "nextjs", category: "frontend", icon_name: "Layers", website_url: null, is_featured: true, sort_order: 1, created_at: NOW, updated_at: NOW },
  { id: "t-2", name: "TypeScript", slug: "typescript", category: "frontend", icon_name: "FileCode2", website_url: null, is_featured: true, sort_order: 2, created_at: NOW, updated_at: NOW },
  { id: "t-3", name: "React", slug: "react", category: "frontend", icon_name: "Atom", website_url: null, is_featured: true, sort_order: 3, created_at: NOW, updated_at: NOW },
  { id: "t-4", name: "Tailwind CSS", slug: "tailwind-css", category: "frontend", icon_name: "Palette", website_url: null, is_featured: true, sort_order: 4, created_at: NOW, updated_at: NOW },
  { id: "t-5", name: "Node.js", slug: "nodejs", category: "backend", icon_name: "Server", website_url: null, is_featured: true, sort_order: 5, created_at: NOW, updated_at: NOW },
  { id: "t-6", name: "PostgreSQL", slug: "postgresql", category: "database", icon_name: "Database", website_url: null, is_featured: true, sort_order: 6, created_at: NOW, updated_at: NOW },
  { id: "t-7", name: "Supabase", slug: "supabase", category: "cloud", icon_name: "Zap", website_url: null, is_featured: true, sort_order: 7, created_at: NOW, updated_at: NOW },
  { id: "t-8", name: "React Native", slug: "react-native", category: "mobile", icon_name: "Smartphone", website_url: null, is_featured: true, sort_order: 8, created_at: NOW, updated_at: NOW },
  { id: "t-9", name: "Python", slug: "python", category: "ai", icon_name: "Cpu", website_url: null, is_featured: true, sort_order: 9, created_at: NOW, updated_at: NOW },
  { id: "t-10", name: "Docker", slug: "docker", category: "devops", icon_name: "Box", website_url: null, is_featured: true, sort_order: 10, created_at: NOW, updated_at: NOW },
  { id: "t-11", name: "Figma", slug: "figma", category: "design", icon_name: "PenTool", website_url: null, is_featured: true, sort_order: 11, created_at: NOW, updated_at: NOW },
  { id: "t-12", name: "Vercel", slug: "vercel", category: "cloud", icon_name: "Globe", website_url: null, is_featured: true, sort_order: 12, created_at: NOW, updated_at: NOW },
];

export const FALLBACK_SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Web Development",
    slug: "web-development",
    tagline: "High-performance web applications engineered for conversion and scale.",
    short_description:
      "Custom Next.js and TypeScript web applications built with clean architecture, strong SEO, and responsive interfaces.",
    description:
      "We build production-grade web applications using Next.js App Router, TypeScript, and PostgreSQL. From marketing platforms to complex customer portals, every build prioritizes Core Web Vitals, accessibility, and maintainable code.",
    icon_name: "Globe",
    deliverables: [
      "Architecture & technical specification",
      "Responsive Next.js & TypeScript frontend",
      "API & database integration",
      "SEO, OpenGraph, and structured data",
      "Automated testing & Vercel deployment",
    ],
    approach: [
      { step: "01", title: "Discovery & Architecture", detail: "Define data models, user flows, and performance budgets before writing code." },
      { step: "02", title: "Iterative Engineering", detail: "Weekly staging builds with strict TypeScript and component-driven UI." },
      { step: "03", title: "QA & Launch", detail: "Cross-browser verification, Lighthouse audits, and zero-downtime rollout." },
    ],
    faqs: [
      { q: "How long does a custom web application take?", a: "Focused marketing or MVP web apps typically ship in 4–8 weeks; full-scale portals take 8–16 weeks depending on integrations." },
      { q: "Do we own the source code?", a: "Yes. You receive full ownership of the repository, documentation, and deployment configuration." },
    ],
    technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Vercel"],
    is_published: true,
    sort_order: 1,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-2",
    title: "Mobile App Development",
    slug: "mobile-app-development",
    tagline: "Intuitive iOS and Android experiences with shared velocity.",
    short_description:
      "Cross-platform mobile applications designed for real-world reliability, offline resilience, and smooth native gestures.",
    description:
      "We craft mobile applications for startups and service businesses using React Native and modern API backends, ensuring consistent UX across iOS and Android without maintaining fragmented codebases.",
    icon_name: "Smartphone",
    deliverables: [
      "iOS & Android application builds",
      "Push notifications & deep linking",
      "Secure authentication & session handling",
      "Real-time booking or order sync",
      "App Store & Play Store release support",
    ],
    approach: [
      { step: "01", title: "Mobile UX Mapping", detail: "Thumb-friendly navigation, offline states, and platform-native patterns." },
      { step: "02", title: "Core Build & API Sync", detail: "Shared TypeScript business logic paired with fast native modules." },
      { step: "03", title: "Device Testing & Store Prep", detail: "Physical device verification and store submission readiness." },
    ],
    faqs: [
      { q: "Do you build for both iOS and Android?", a: "Yes, using React Native we target both platforms from a unified codebase while preserving native performance." },
    ],
    technologies: ["React Native", "TypeScript", "Supabase", "Node.js"],
    is_published: true,
    sort_order: 2,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-3",
    title: "SaaS Development",
    slug: "saas-development",
    tagline: "Multi-tenant software products built from MVP to recurring revenue.",
    short_description:
      "End-to-end SaaS engineering covering multi-tenancy, role-based access control, billing workflows, and admin tooling.",
    description:
      "We partner with founders to turn domain expertise into reliable SaaS platforms. Our builds include tenant isolation, subscription readiness, audit-friendly data schemas, and clean operator dashboards.",
    icon_name: "Layers",
    deliverables: [
      "Multi-tenant PostgreSQL schema & RLS",
      "Role-based access control (RBAC)",
      "Subscription & billing integration",
      "Customer & admin dashboards",
      "Usage analytics & onboarding flows",
    ],
    approach: [
      { step: "01", title: "Product Scoping", detail: "Isolate the core workflow that proves value quickly without over-engineering." },
      { step: "02", title: "Multi-Tenant Foundation", detail: "Strict row-level security, clean APIs, and modular UI components." },
      { step: "03", title: "Launch & Iteration", detail: "Telemetry, feedback loops, and rapid post-launch feature delivery." },
    ],
    faqs: [
      { q: "Can you take an existing prototype to production?", a: "Yes. We regularly audit, refactor, and harden early prototypes into multi-tenant production SaaS systems." },
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Docker"],
    is_published: true,
    sort_order: 3,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-4",
    title: "UI/UX Design",
    slug: "ui-ux-design",
    tagline: "Interfaces that earn trust and reduce friction on every screen.",
    short_description:
      "Product design systems, wireframes, interactive prototypes, and accessible UI built for clarity and conversion.",
    description:
      "Good design is structural, not decorative. We design clear information hierarchies, reusable component libraries, and WCAG-conscious interfaces that translate directly into clean frontend code.",
    icon_name: "PenTool",
    deliverables: [
      "User flows & information architecture",
      "Wireframes & interactive Figma prototypes",
      "Design system & component tokens",
      "Responsive mobile & desktop layouts",
      "Developer-ready handoff specs",
    ],
    approach: [
      { step: "01", title: "UX Audit & Flows", detail: "Map every user decision point and remove unnecessary steps." },
      { step: "02", title: "Visual System", detail: "Define typography, spacing, contrast, and reusable states." },
      { step: "03", title: "Interactive Validation", detail: "Clickable prototypes tested before engineering begins." },
    ],
    faqs: [
      { q: "Can we engage SoftZoof for design only?", a: "Yes, we deliver standalone Figma design systems and prototypes, or pair design directly with our engineering team." },
    ],
    technologies: ["Figma", "Tailwind CSS", "React"],
    is_published: true,
    sort_order: 4,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-5",
    title: "Backend and Cloud Development",
    slug: "backend-cloud-development",
    tagline: "Resilient APIs, normalized databases, and secure cloud infrastructure.",
    short_description:
      "PostgreSQL architecture, Row Level Security, REST/RPC APIs, background jobs, and automated cloud deployments.",
    description:
      "We engineer backends that stay predictable under load. From normalized Supabase/PostgreSQL schemas and strict RLS policies to rate-limited APIs and storage pipelines, security and data integrity come first.",
    icon_name: "Server",
    deliverables: [
      "Normalized PostgreSQL schema & migrations",
      "Row Level Security (RLS) & auth guards",
      "Rate-limited REST & serverless APIs",
      "File storage & media pipelines",
      "CI/CD & observability setup",
    ],
    approach: [
      { step: "01", title: "Data & Threat Modeling", detail: "Design constraints, indexes, and access boundaries up front." },
      { step: "02", title: "API & Migration Build", detail: "Versioned SQL migrations, Zod validation, and automated tests." },
      { step: "03", title: "Hardening", detail: "Load checks, secret hygiene, and backup verification." },
    ],
    faqs: [
      { q: "Do you work with existing cloud providers?", a: "Yes. While Supabase and Vercel are our default stack for speed, we also deploy on AWS, Docker, and self-hosted PostgreSQL." },
    ],
    technologies: ["PostgreSQL", "Supabase", "Node.js", "Docker", "TypeScript"],
    is_published: true,
    sort_order: 5,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "srv-6",
    title: "AI and Automation",
    slug: "ai-automation",
    tagline: "Practical AI workflows that save operational hours.",
    short_description:
      "LLM-powered assistants, document extraction, workflow automation, and human-in-the-loop internal tools.",
    description:
      "We integrate AI where it creates measurable operational leverage—structured data extraction, triage assistants, semantic search, and automated reporting—with strict guardrails and cost controls.",
    icon_name: "Sparkles",
    deliverables: [
      "Workflow & ROI assessment",
      "Structured LLM extraction & tool-calling",
      "Vector search & knowledge retrieval",
      "Evaluation harnesses & guardrails",
      "Human-in-the-loop review dashboards",
    ],
    approach: [
      { step: "01", title: "Use-Case Triage", detail: "Identify high-volume manual workflows where AI is reliable and auditable." },
      { step: "02", title: "Pipeline & Guardrails", detail: "Strict schema outputs, fallbacks, and latency/cost monitoring." },
      { step: "03", title: "Evaluation & Rollout", detail: "Test against real edge cases before exposing to end users." },
    ],
    faqs: [
      { q: "How do you prevent hallucinations in business workflows?", a: "We constrain outputs with Zod/JSON schemas, ground responses in retrieved records, and keep human approval on high-stakes actions." },
    ],
    technologies: ["Python", "TypeScript", "Next.js", "PostgreSQL"],
    is_published: true,
    sort_order: 6,
    created_at: NOW,
    updated_at: NOW,
  },
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "proj-lookbook",
    title: "LookBook",
    slug: "lookbook",
    tagline: "End-to-end salon discovery, service booking, and appointment management ecosystem.",
    short_description:
      "A dual-sided salon booking platform connecting customers with verified salons, stylists, and real-time slot availability.",
    industry: "Beauty & Wellness",
    project_type: "Mobile Applications",
    category_id: null,
    status: "Live",
    is_published: true,
    is_featured: true,
    sort_order: 1,
    cover_image_url: null,
    live_url: "https://play.google.com/store/apps/details?id=com.lookbook.app",
    repo_url: null,
    overview:
      "LookBook is a digital ecosystem designed for modern salons and their clients, unifying service discovery, stylist selection, slot booking, and salon schedule management.",
    problem:
      "Independent salons frequently rely on phone calls and fragmented messaging apps to manage bookings, leading to double-bookings, missed appointments, and poor discoverability for new clients.",
    objectives:
      "Create a fast, mobile-first booking flow for clients while giving salon owners a clear daily calendar, service catalog, and staff availability dashboard.",
    solution:
      "We designed and engineered a unified booking architecture with real-time slot locking, service duration calculation, and separate customer and salon operator workflows.",
    research:
      "Mapped typical salon booking journeys across haircuts, grooming, and multi-service packages to minimize steps from discovery to confirmed slot.",
    ux_ui:
      "High-contrast editorial cards for salon portfolios paired with a three-step booking drawer optimized for one-handed mobile use.",
    architecture:
      "Modular frontend backed by PostgreSQL relational scheduling tables, conflict-free slot queries, and role-separated access control.",
    features: [
      "Service & stylist catalog",
      "Real-time slot availability",
      "Multi-service duration calculation",
      "Salon operator schedule board",
      "Booking status notifications",
    ],
    challenges:
      "Handling overlapping service durations across multiple stylists without race conditions during peak hours.",
    solutions_implemented:
      "Implemented transactional slot reservation checks and deterministic availability windows per stylist.",
    team_contributions: [
      { role: "Product Architecture & Full-Stack Engineering", area: "Core booking engine, schema design, and responsive UI" },
    ],
    verified_outcomes: [
      "Unified customer booking and salon management into a single coherent data model (currently in active development).",
    ],
    client_name: "SoftZoof Product Venture",
    timeline: "Active Development",
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
    technologies: FALLBACK_TECHNOLOGIES.filter((t) =>
      ["react-native", "typescript", "nodejs", "postgresql", "supabase"].includes(t.slug)
    ),
    media: [],
  },
  {
    id: "proj-dac-hirring",
    title: "DAC-HIRRING",
    slug: "dac-hirring",
    tagline: "Specialized healthcare recruitment and candidate CRM platform.",
    short_description:
      "A domain-focused hiring and candidate pipeline platform built for healthcare organizations and medical staffing teams.",
    industry: "Healthcare & Staffing",
    project_type: "Web Applications",
    category_id: null,
    status: "Prototype",
    is_published: true,
    is_featured: true,
    sort_order: 2,
    cover_image_url: null,
    live_url: null,
    repo_url: null,
    overview:
      "DAC-HIRRING streamlines how healthcare clinics and staffing coordinators source, screen, and track medical professionals across specialized roles.",
    problem:
      "Generic applicant tracking systems lack healthcare-specific credentialing fields, shift preferences, and compliance document tracking.",
    objectives:
      "Deliver a structured candidate CRM with fast filtering by specialty, license status, and pipeline stage.",
    solution:
      "Built a clean recruitment workspace featuring role-based pipelines, structured candidate profiles, and quick status transitions.",
    research:
      "Analyzed healthcare recruiter workflows to prioritize credential verification visibility and rapid candidate shortlisting.",
    ux_ui:
      "Dense yet scannable table and kanban views with keyboard-friendly filtering and clear status indicators.",
    architecture:
      "TypeScript web application with normalized candidate, credential, and stage-history tables protected by role-based access.",
    features: [
      "Healthcare-specific candidate profiles",
      "Multi-stage recruitment pipeline",
      "Specialty & credential filtering",
      "Recruiter notes & activity log",
      "Role-based team access",
    ],
    challenges:
      "Balancing rich compliance metadata with fast daily recruiter triage speed.",
    solutions_implemented:
      "Designed progressive disclosure drawers so recruiters scan key credentials in the list and inspect full documents on demand.",
    team_contributions: [
      { role: "Product Design & Full-Stack Prototype", area: "CRM data modeling, pipeline UI, and validation layer" },
    ],
    verified_outcomes: [
      "Completed functional prototype validating end-to-end healthcare candidate pipeline workflows.",
    ],
    client_name: "Healthcare Staffing Partner",
    timeline: "Prototype Phase",
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
    technologies: FALLBACK_TECHNOLOGIES.filter((t) =>
      ["nextjs", "typescript", "react", "tailwind-css", "postgresql", "supabase"].includes(t.slug)
    ),
    media: [],
  },
  {
    id: "proj-hms",
    title: "Hospital Management System",
    slug: "hospital-management-system",
    tagline: "Integrated clinical and operational software for hospital workflows.",
    short_description:
      "Comprehensive hospital operations software covering patient registration, OPD/IPD coordination, billing, and department workflows.",
    industry: "Healthcare Operations",
    project_type: "Enterprise Software",
    category_id: null,
    status: "In Development",
    is_published: true,
    is_featured: true,
    sort_order: 3,
    cover_image_url: null,
    live_url: null,
    repo_url: null,
    overview:
      "An operational software suite built to unify front-desk registration, doctor consultations, pharmacy/lab coordination, and billing within a single reliable system.",
    problem:
      "Many mid-sized clinics and hospitals operate with disconnected spreadsheets and legacy desktop tools, causing delays at reception and fragmented patient records.",
    objectives:
      "Provide a dependable, role-based web system with clear audit trails, fast patient lookup, and structured clinical handoffs.",
    solution:
      "Architected a modular enterprise web platform with strict role separation for reception, doctors, lab staff, and administrators.",
    research:
      "Shadowed clinical reception and billing desks to eliminate repetitive data entry during peak OPD hours.",
    ux_ui:
      "Clarity-first clinical interface with high-contrast typography, minimal visual noise, and keyboard-navigable forms.",
    architecture:
      "Normalized PostgreSQL schema with strict foreign-key integrity, audit timestamps, and role-scoped API endpoints.",
    features: [
      "Patient registration & UHID lookup",
      "OPD appointment queue",
      "Departmental handoff workflows",
      "Structured billing & invoices",
      "Role-based staff permissions",
    ],
    challenges:
      "Ensuring strict data isolation between administrative, clinical, and billing roles without slowing down reception.",
    solutions_implemented:
      "Implemented granular permission guards and streamlined single-screen patient intake forms.",
    team_contributions: [
      { role: "System Architecture & Engineering", area: "Database normalization, RBAC, and operational modules" },
    ],
    verified_outcomes: [
      "Core patient intake, queue, and billing modules engineered and undergoing iterative clinical workflow testing.",
    ],
    client_name: "Clinical Operations Suite",
    timeline: "In Development",
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
    technologies: FALLBACK_TECHNOLOGIES.filter((t) =>
      ["nextjs", "typescript", "postgresql", "nodejs", "docker"].includes(t.slug)
    ),
    media: [],
  },
  {
    id: "proj-restaurantos",
    title: "RestaurantOS",
    slug: "restaurantos",
    tagline: "Multi-tenant restaurant management and QR ordering SaaS.",
    short_description:
      "A cloud SaaS platform enabling restaurants to manage digital menus, QR table ordering, kitchen tickets, and daily operations.",
    industry: "Hospitality & Food Tech",
    project_type: "SaaS",
    category_id: null,
    status: "In Development",
    is_published: true,
    is_featured: true,
    sort_order: 4,
    cover_image_url: null,
    live_url: null,
    repo_url: null,
    overview:
      "RestaurantOS brings contactless QR table ordering, live kitchen order display, and menu management together in a lightweight multi-tenant SaaS.",
    problem:
      "Restaurants often pay high commission fees to third-party aggregators or struggle with clunky POS add-ons for simple dine-in QR ordering.",
    objectives:
      "Build a fast, zero-app-download QR ordering experience for diners paired with an instant kitchen and floor management dashboard.",
    solution:
      "Engineered a multi-tenant SaaS architecture where each restaurant gets isolated menus, table QR codes, and real-time order status updates.",
    research:
      "Studied dine-in ordering friction to ensure diners can browse categories, customize items, and place orders in under 30 seconds.",
    ux_ui:
      "Clean mobile menu cards with dietary tags for diners, paired with high-contrast dark-mode kitchen ticket views for staff.",
    architecture:
      "Multi-tenant PostgreSQL schema with tenant-scoped Row Level Security, real-time order state transitions, and responsive Next.js storefront.",
    features: [
      "Dynamic QR code table ordering",
      "Real-time kitchen ticket board",
      "Instant menu & availability editor",
      "Multi-tenant restaurant isolation",
      "Order status tracking for diners",
    ],
    challenges:
      "Keeping menu updates and table order states synchronized across diner devices and kitchen screens.",
    solutions_implemented:
      "Structured deterministic order state machines and lightweight realtime subscriptions.",
    team_contributions: [
      { role: "SaaS Architecture & Full-Stack Build", area: "Multi-tenant schema, QR ordering flow, and KDS interface" },
    ],
    verified_outcomes: [
      "Multi-tenant menu, QR table routing, and kitchen ticket workflows implemented in active development.",
    ],
    client_name: "SoftZoof SaaS Product",
    timeline: "In Development",
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
    technologies: FALLBACK_TECHNOLOGIES.filter((t) =>
      ["nextjs", "typescript", "tailwind-css", "supabase", "postgresql", "vercel"].includes(t.slug)
    ),
    media: [],
  },
  {
    id: "proj-typing-master",
    title: "TypeSprint — Typing Master",
    slug: "typing-master",
    tagline: "Real-time multilingual typing speed, code practice, and accuracy platform.",
    short_description:
      "A high-precision typing benchmark and practice web app supporting English, Hindi, and Urdu alongside code snippets, custom texts, and live WPM/accuracy telemetry.",
    industry: "EdTech & Productivity",
    project_type: "Web Applications",
    category_id: null,
    status: "Live",
    is_published: true,
    is_featured: true,
    sort_order: 5,
    cover_image_url: null,
    live_url: null,
    repo_url: null,
    overview:
      "TypeSprint (Typing Master) is a distraction-free typing speed test and skill-building platform engineered for students, exam aspirants, and software developers.",
    problem:
      "Most online typing tools are cluttered with ads, lack regional language support (such as Hindi and Urdu), and do not offer structured code-typing or difficulty modes.",
    objectives:
      "Deliver sub-frame keystroke responsiveness, real-time WPM and accuracy calculation, multilingual script support, and dedicated Code, Quote, Words, and Numbers modes.",
    solution:
      "Built a Next.js and TypeScript web application with zero-lag keystroke tracking, configurable durations (15s–120s), difficulty tiers (Beginner, Intermediate, Advanced), and custom practice sessions.",
    research:
      "Evaluated common typing test friction points including cursor lag, harsh error feedback, and poor keyboard ergonomics guidance.",
    ux_ui:
      "High-contrast dark focus mode with crisp monospace typography, live caret tracking, and minimal top-level controls for Languages, Code, Custom, Practice, and Tools.",
    architecture:
      "Client-side keystroke state engine paired with Next.js App Router, TypeScript strict mode, and Supabase authentication for saving user progress.",
    features: [
      "Multilingual support (English, Hindi, Urdu)",
      "Time, Words, Quote, Code & Numbers modes",
      "Real-time WPM & accuracy telemetry",
      "Beginner, Intermediate & Advanced difficulty tiers",
      "Custom text practice & virtual keyboard toggle",
    ],
    challenges:
      "Maintaining accurate WPM, character-level error tracking, and smooth caret movement across both LTR (English/Hindi) and RTL (Urdu) scripts.",
    solutions_implemented:
      "Normalized keystroke buffer comparisons per grapheme cluster and isolated directionality per language mode.",
    team_contributions: [
      { role: "Product Design & Full-Stack Engineering", area: "Keystroke engine, multilingual UI, and Next.js build" },
    ],
    verified_outcomes: [
      "Shipped responsive typing benchmark and multilingual practice modes in a clean, ad-free interface.",
    ],
    client_name: "SoftZoof Product Venture",
    timeline: "Live Product",
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
    technologies: FALLBACK_TECHNOLOGIES.filter((t) =>
      ["nextjs", "typescript", "react", "tailwind-css", "supabase", "vercel"].includes(t.slug)
    ),
    media: [],
  },
];

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Designing Multi-Tenant SaaS Schemas with PostgreSQL Row Level Security",
    slug: "multi-tenant-saas-postgresql-rls",
    excerpt:
      "How we structure tenant isolation, indexes, and RLS policies so application bugs never leak cross-tenant data.",
    content: `## Why Database-Level Isolation Matters

Application-level \`WHERE tenant_id = ?\` filters are easy to forget in a new endpoint or background script. By enforcing Row Level Security (RLS) directly in PostgreSQL, the database itself becomes the final boundary.

## Core Patterns We Use at SoftZoof

1. **Explicit Membership Tables**: Map \`auth.uid()\` to \`tenant_id\` and \`role\` via an indexed membership table.
2. **Security Definer Helpers**: Encapsulate role checks in stable SQL functions so policies stay readable and fast.
3. **Index Everything Policies Touch**: Every column referenced in an RLS \`USING\` clause needs a supporting B-tree index to avoid sequential scans.

## Testing Policies

We pair migrations with automated integration checks that verify unauthenticated, viewer, and admin roles against every table.`,
    cover_image_url: null,
    category_id: null,
    author_id: null,
    tags: ["PostgreSQL", "Supabase", "SaaS", "Security"],
    reading_time_minutes: 5,
    is_published: true,
    is_featured: true,
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
  {
    id: "art-2",
    title: "From Prototype to Production: Our Engineering Checklist for Early-Stage Founders",
    slug: "prototype-to-production-engineering-checklist",
    excerpt:
      "What separates a fragile demo from software that real customers can depend on every day.",
    content: `## Speed Without Structural Debt

Early-stage products need fast iteration, but skipping input validation, error boundaries, and database constraints slows teams down within weeks.

## The Five Pillars

- **Strict TypeScript & Zod**: Validate at every boundary—forms, API routes, and webhooks.
- **Normalized Schemas**: Foreign keys and check constraints prevent silent data corruption.
- **Accessible UI Primitives**: Keyboard navigation and contrast from day one.
- **Observability**: Structured error logs and health checks before launch.
- **Clean Deployment**: Reproducible builds with environment separation.`,
    cover_image_url: null,
    category_id: null,
    author_id: null,
    tags: ["Engineering", "TypeScript", "Next.js", "Startups"],
    reading_time_minutes: 4,
    is_published: true,
    is_featured: false,
    published_at: NOW,
    created_at: NOW,
    updated_at: NOW,
  },
];

// Intentionally empty by default: never publish placeholder people or invented testimonials
export const FALLBACK_TEAM: TeamMember[] = [];
export const FALLBACK_TESTIMONIALS: Testimonial[] = [];
