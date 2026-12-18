export type UserRole = "admin" | "editor" | "viewer";

export type ProjectCategory =
  | "Web Applications"
  | "Mobile Applications"
  | "SaaS"
  | "Enterprise Software"
  | "UI/UX"
  | "AI & Automation";

export type ProjectStatus =
  | "Draft"
  | "Prototype"
  | "In Development"
  | "Live"
  | "Archived";

export type TechCategory =
  | "frontend"
  | "backend"
  | "database"
  | "cloud"
  | "mobile"
  | "ai"
  | "design"
  | "devops";

export type InquiryStatus =
  | "new"
  | "reviewing"
  | "qualified"
  | "proposal_sent"
  | "won"
  | "archived";

export type BudgetCurrency = "INR" | "USD";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: "project" | "article" | "service";
  description: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Technology {
  id: string;
  name: string;
  slug: string;
  category: TechCategory;
  icon_name: string | null;
  website_url: string | null;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectMedia {
  id: string;
  project_id: string;
  url: string;
  alt_text: string;
  caption: string | null;
  media_type: "image" | "video";
  is_cover: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TeamContribution {
  role: string;
  area: string;
  member_name?: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tagline: string | null;
  short_description: string;
  industry: string;
  project_type: ProjectCategory;
  category_id: string | null;
  status: ProjectStatus;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  cover_image_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  overview: string | null;
  problem: string | null;
  objectives: string | null;
  solution: string | null;
  research: string | null;
  ux_ui: string | null;
  architecture: string | null;
  features: string[];
  challenges: string | null;
  solutions_implemented: string | null;
  team_contributions: TeamContribution[];
  verified_outcomes: string[];
  client_name: string | null;
  timeline: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  technologies?: Technology[];
  media?: ProjectMedia[];
}

export interface ServiceApproachStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  short_description: string;
  description: string;
  icon_name: string;
  deliverables: string[];
  approach: ServiceApproachStep[];
  faqs: ServiceFaq[];
  technologies: string[];
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  slug: string;
  designation: string;
  bio: string;
  avatar_url: string | null;
  specializations: string[];
  skills: string[];
  linkedin_url: string | null;
  github_url: string | null;
  portfolio_url: string | null;
  featured_project_slugs: string[];
  is_founder: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string;
  company: string;
  country: string | null;
  quote: string;
  avatar_url: string | null;
  project_id: string | null;
  rating: number | null;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  category_id: string | null;
  author_id: string | null;
  tags: string[];
  reading_time_minutes: number;
  is_published: boolean;
  is_featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category?: Category | null;
  author?: TeamMember | null;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  country: string;
  project_type: string;
  budget_currency: BudgetCurrency;
  budget_range: string;
  timeline: string;
  description: string;
  reference_urls: string[];
  status: InquiryStatus;
  internal_notes: string | null;
  ip_hash: string | null;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  studio_name: string;
  tagline: string;
  positioning: string;
  contact_email: string;
  phone: string | null;
  location: string;
  timezone: string;
  availability_status: string;
  hero_headline: string;
  hero_subheadline: string;
  footer_copyright: string;
  seo_title_template: string;
  seo_default_description: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon_name: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}
