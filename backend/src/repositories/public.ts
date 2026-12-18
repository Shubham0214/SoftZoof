import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  FALLBACK_ARTICLES,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_SOCIAL_LINKS,
  FALLBACK_TEAM,
  FALLBACK_TECHNOLOGIES,
  FALLBACK_TESTIMONIALS,
} from "../data/fallback";
import { isSupabaseConfigured } from "../lib/supabase";
import type {
  Article,
  Project,
  ProjectMedia,
  Service,
  SiteSettings,
  SocialLink,
  TeamMember,
  Technology,
  Testimonial,
} from "../types/domain";

function getPublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_SITE_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .single<SiteSettings>();

  if (error || !data) return FALLBACK_SITE_SETTINGS;
  return data;
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_SOCIAL_LINKS;

  const { data, error } = await supabase
    .from("social_links")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_SOCIAL_LINKS;
  return data as SocialLink[];
}

export async function getTechnologies(): Promise<Technology[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_TECHNOLOGIES;

  const { data, error } = await supabase
    .from("technologies")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_TECHNOLOGIES;
  return data as Technology[];
}

export async function getPublishedServices(): Promise<Service[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_SERVICES;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_SERVICES;
  return data as Service[];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getPublishedServices();
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedProjects(options?: {
  featuredOnly?: boolean;
  category?: string;
}): Promise<Project[]> {
  const supabase = getPublicClient();
  if (!supabase) {
    let list = FALLBACK_PROJECTS;
    if (options?.featuredOnly) list = list.filter((p) => p.is_featured);
    if (options?.category && options.category !== "All") {
      list = list.filter((p) => p.project_type === options.category);
    }
    return list;
  }

  let query = supabase
    .from("projects")
    .select(
      `
      *,
      project_media(*),
      project_technologies(technologies(*))
    `
    )
    .eq("is_published", true)
    .neq("status", "Archived")
    .order("sort_order", { ascending: true });

  if (options?.featuredOnly) {
    query = query.eq("is_featured", true);
  }
  if (options?.category && options.category !== "All") {
    query = query.eq("project_type", options.category);
  }

  const { data, error } = await query;
  if (error || !data) return FALLBACK_PROJECTS;

  return data.map((row: Record<string, unknown>) => {
    const rawTechs = (row.project_technologies as { technologies: Technology | null }[] | undefined) ?? [];
    const technologies = rawTechs
      .map((item) => item.technologies)
      .filter((t): t is Technology => Boolean(t));
    const media = ((row.project_media as ProjectMedia[] | undefined) ?? []).sort(
      (a, b) => a.sort_order - b.sort_order
    );

    const { project_technologies: _pt, project_media: _pm, ...rest } = row;
    return {
      ...(rest as unknown as Project),
      technologies,
      media,
    };
  });
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getActiveTeamMembers(): Promise<TeamMember[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_TEAM;

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return FALLBACK_TEAM;
  return data as TeamMember[];
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | null> {
  const members = await getActiveTeamMembers();
  return members.find((m) => m.slug === slug) ?? null;
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_TESTIMONIALS;

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data) return FALLBACK_TESTIMONIALS;
  return data as Testimonial[];
}

export async function getPublishedArticles(): Promise<Article[]> {
  const supabase = getPublicClient();
  if (!supabase) return FALLBACK_ARTICLES;

  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error || !data || data.length === 0) return FALLBACK_ARTICLES;
  return data as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const articles = await getPublishedArticles();
  return articles.find((a) => a.slug === slug) ?? null;
}
