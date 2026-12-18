import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "Web Applications",
  "Mobile Applications",
  "SaaS",
  "Enterprise Software",
  "UI/UX",
  "AI & Automation",
] as const;

export const PROJECT_STATUSES = [
  "Draft",
  "Prototype",
  "In Development",
  "Live",
  "Archived",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "reviewing",
  "qualified",
  "proposal_sent",
  "won",
  "archived",
] as const;

export const BUDGET_RANGES: Record<"INR" | "USD", readonly string[]> = {
  INR: [
    "Under ₹1,50,000",
    "₹1,50,000 – ₹4,00,000",
    "₹4,00,000 – ₹10,00,000",
    "₹10,00,000+",
  ],
  USD: [
    "Under $2,500",
    "$2,500 – $7,500",
    "$7,500 – $20,000",
    "$20,000+",
  ],
} as const;

export const TIMELINE_OPTIONS = [
  "ASAP (2–4 weeks)",
  "1–2 months",
  "2–4 months",
  "4+ months / Ongoing",
  "Flexible / Exploring",
] as const;

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || /^https?:\/\/.+/i.test(val),
    "Must be a valid http:// or https:// URL"
  )
  .optional()
  .nullable();

export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work or personal email address.")
    .max(200),
  company: z.string().trim().max(120).optional().default(""),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(100),
  project_type: z
    .string()
    .trim()
    .min(2, "Please select a project type.")
    .max(100),
  budget_currency: z.enum(["INR", "USD"]),
  budget_range: z
    .string()
    .trim()
    .min(2, "Please select an estimated budget range.")
    .max(100),
  timeline: z
    .string()
    .trim()
    .min(2, "Please select your target timeline.")
    .max(100),
  description: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project goals.")
    .max(4000, "Description must be under 4,000 characters."),
  reference_urls: z
    .array(
      z
        .string()
        .trim()
        .url("Each reference must be a valid URL starting with https:// or http://")
    )
    .max(5, "You can include up to 5 reference URLs.")
    .optional()
    .default([]),
  // Bot-protection fields
  website_hp: z.string().max(0).optional().default(""),
  form_started_at: z.number().optional(),
  turnstile_token: z.string().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const projectInputSchema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only"),
  tagline: z.string().trim().max(240).optional().nullable(),
  short_description: z.string().trim().min(10).max(500),
  industry: z.string().trim().min(2).max(120),
  project_type: z.enum(PROJECT_CATEGORIES),
  status: z.enum(PROJECT_STATUSES),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).default(0),
  cover_image_url: optionalUrl,
  live_url: optionalUrl,
  repo_url: optionalUrl,
  overview: z.string().trim().optional().nullable(),
  problem: z.string().trim().optional().nullable(),
  objectives: z.string().trim().optional().nullable(),
  solution: z.string().trim().optional().nullable(),
  research: z.string().trim().optional().nullable(),
  ux_ui: z.string().trim().optional().nullable(),
  architecture: z.string().trim().optional().nullable(),
  features: z.array(z.string().trim().min(1)).default([]),
  challenges: z.string().trim().optional().nullable(),
  solutions_implemented: z.string().trim().optional().nullable(),
  team_contributions: z
    .array(
      z.object({
        role: z.string().trim().min(1),
        area: z.string().trim().min(1),
        member_name: z.string().trim().optional(),
      })
    )
    .default([]),
  verified_outcomes: z.array(z.string().trim().min(1)).default([]),
  client_name: z.string().trim().max(120).optional().nullable(),
  timeline: z.string().trim().max(120).optional().nullable(),
  technology_ids: z.array(z.string().uuid()).optional(),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;

export const serviceInputSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  tagline: z.string().trim().min(5).max(240),
  short_description: z.string().trim().min(10).max(400),
  description: z.string().trim().min(20).max(4000),
  icon_name: z.string().trim().min(1).max(60).default("Code2"),
  deliverables: z.array(z.string().trim().min(1)).default([]),
  approach: z
    .array(
      z.object({
        step: z.string().trim().min(1),
        title: z.string().trim().min(1),
        detail: z.string().trim().min(1),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        q: z.string().trim().min(1),
        a: z.string().trim().min(1),
      })
    )
    .default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  is_published: z.boolean().default(true),
  sort_order: z.number().int().min(0).default(0),
});

export type ServiceInput = z.infer<typeof serviceInputSchema>;

export const teamMemberInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/),
  designation: z.string().trim().min(2).max(120),
  bio: z.string().trim().min(10).max(3000),
  avatar_url: optionalUrl,
  specializations: z.array(z.string().trim().min(1)).default([]),
  skills: z.array(z.string().trim().min(1)).default([]),
  linkedin_url: optionalUrl,
  github_url: optionalUrl,
  portfolio_url: optionalUrl,
  featured_project_slugs: z.array(z.string().trim().min(1)).default([]),
  is_founder: z.boolean().default(false),
  is_active: z.boolean().default(true),
  sort_order: z.number().int().min(0).default(0),
});

export type TeamMemberInput = z.infer<typeof teamMemberInputSchema>;

export const technologyInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  category: z.enum([
    "frontend",
    "backend",
    "database",
    "cloud",
    "mobile",
    "ai",
    "design",
    "devops",
  ]),
  icon_name: z.string().trim().max(60).optional().nullable(),
  website_url: optionalUrl,
  is_featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).default(0),
});

export type TechnologyInput = z.infer<typeof technologyInputSchema>;

export const testimonialInputSchema = z.object({
  author_name: z.string().trim().min(2).max(120),
  author_role: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  country: z.string().trim().max(100).optional().nullable(),
  quote: z.string().trim().min(10).max(1200),
  avatar_url: optionalUrl,
  project_id: z.string().uuid().optional().nullable(),
  rating: z.number().int().min(1).max(5).optional().nullable(),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).default(0),
});

export type TestimonialInput = z.infer<typeof testimonialInputSchema>;

export const articleInputSchema = z.object({
  title: z.string().trim().min(5).max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9-]+$/),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20),
  cover_image_url: optionalUrl,
  category_id: z.string().uuid().optional().nullable(),
  author_id: z.string().uuid().optional().nullable(),
  tags: z.array(z.string().trim().min(1)).default([]),
  reading_time_minutes: z.number().int().min(1).max(60).default(5),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
});

export type ArticleInput = z.infer<typeof articleInputSchema>;

export const inquiryUpdateSchema = z.object({
  status: z.enum(INQUIRY_STATUSES),
  internal_notes: z.string().trim().max(4000).optional().nullable(),
});

export const siteSettingsInputSchema = z.object({
  studio_name: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(2).max(180),
  positioning: z.string().trim().min(5).max(400),
  contact_email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().nullable(),
  location: z.string().trim().min(2).max(160),
  timezone: z.string().trim().min(2).max(80),
  availability_status: z.string().trim().min(2).max(160),
  hero_headline: z.string().trim().min(2).max(180),
  hero_subheadline: z.string().trim().min(5).max(400),
  footer_copyright: z.string().trim().min(2).max(160),
  seo_title_template: z.string().trim().min(2).max(120),
  seo_default_description: z.string().trim().min(10).max(320),
});
