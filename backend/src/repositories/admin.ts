import { createAdminSupabaseClient, isServiceRoleConfigured } from "../lib/supabase";
import type {
  Article,
  Inquiry,
  Project,
  Service,
  SiteSettings,
  TeamMember,
  Technology,
  Testimonial,
} from "../types/domain";
import type {
  ArticleInput,
  InquiryInput,
  ProjectInput,
  ServiceInput,
  TeamMemberInput,
  TechnologyInput,
  TestimonialInput,
} from "../validation/schemas";

export interface AdminOverviewStats {
  totalProjects: number;
  publishedProjects: number;
  totalServices: number;
  totalTeamMembers: number;
  totalArticles: number;
  totalInquiries: number;
  newInquiries: number;
  totalTestimonials: number;
}

export async function createInquiryRecord(params: {
  input: InquiryInput;
  ipHash: string;
  userAgent: string;
}): Promise<{ id: string }> {
  if (!isServiceRoleConfigured()) {
    // Allow graceful local testing when Supabase is not yet wired
    return { id: `local-${Date.now()}` };
  }

  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("inquiries")
    .insert({
      name: params.input.name,
      email: params.input.email,
      company: params.input.company || null,
      country: params.input.country,
      project_type: params.input.project_type,
      budget_currency: params.input.budget_currency,
      budget_range: params.input.budget_range,
      timeline: params.input.timeline,
      description: params.input.description,
      reference_urls: params.input.reference_urls,
      status: "new",
      ip_hash: params.ipHash,
      user_agent: params.userAgent.slice(0, 300),
    })
    .select("id")
    .single<{ id: string }>();

  if (error || !data) {
    throw new Error(error?.message || "Failed to persist inquiry");
  }
  return data;
}

export async function getAdminOverviewStats(): Promise<AdminOverviewStats> {
  const admin = createAdminSupabaseClient();
  const [projects, services, team, articles, inquiries, testimonials] =
    await Promise.all([
      admin.from("projects").select("id, is_published"),
      admin.from("services").select("id", { count: "exact", head: true }),
      admin.from("team_members").select("id", { count: "exact", head: true }),
      admin.from("articles").select("id", { count: "exact", head: true }),
      admin.from("inquiries").select("id, status"),
      admin.from("testimonials").select("id", { count: "exact", head: true }),
    ]);

  const projectRows = (projects.data ?? []) as { id: string; is_published: boolean }[];
  const inquiryRows = (inquiries.data ?? []) as { id: string; status: string }[];

  return {
    totalProjects: projectRows.length,
    publishedProjects: projectRows.filter((p) => p.is_published).length,
    totalServices: services.count ?? 0,
    totalTeamMembers: team.count ?? 0,
    totalArticles: articles.count ?? 0,
    totalInquiries: inquiryRows.length,
    newInquiries: inquiryRows.filter((i) => i.status === "new").length,
    totalTestimonials: testimonials.count ?? 0,
  };
}

export async function adminListProjects(): Promise<Project[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Project[];
}

export async function adminUpsertProject(
  input: ProjectInput,
  id?: string
): Promise<Project> {
  const admin = createAdminSupabaseClient();
  const { technology_ids, ...payload } = input;
  const row = {
    ...payload,
    published_at: payload.is_published ? new Date().toISOString() : null,
  };

  const query = id
    ? admin.from("projects").update(row).eq("id", id).select("*").single<Project>()
    : admin.from("projects").insert(row).select("*").single<Project>();

  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save project");

  if (technology_ids) {
    await admin.from("project_technologies").delete().eq("project_id", data.id);
    if (technology_ids.length > 0) {
      await admin.from("project_technologies").insert(
        technology_ids.map((techId) => ({
          project_id: data.id,
          technology_id: techId,
        }))
      );
    }
  }

  return data;
}

export async function adminDeleteProject(id: string): Promise<void> {
  const admin = createAdminSupabaseClient();
  const { error } = await admin.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function adminListInquiries(): Promise<Inquiry[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Inquiry[];
}

export async function adminUpdateInquiry(
  id: string,
  payload: { status: Inquiry["status"]; internal_notes?: string | null }
): Promise<Inquiry> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("inquiries")
    .update(payload)
    .eq("id", id)
    .select("*")
    .single<Inquiry>();
  if (error || !data) throw new Error(error?.message || "Failed to update inquiry");
  return data;
}

export async function adminListServices(): Promise<Service[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Service[];
}

export async function adminUpsertService(
  input: ServiceInput,
  id?: string
): Promise<Service> {
  const admin = createAdminSupabaseClient();
  const query = id
    ? admin.from("services").update(input).eq("id", id).select("*").single<Service>()
    : admin.from("services").insert(input).select("*").single<Service>();
  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save service");
  return data;
}

export async function adminListTeam(): Promise<TeamMember[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as TeamMember[];
}

export async function adminUpsertTeamMember(
  input: TeamMemberInput,
  id?: string
): Promise<TeamMember> {
  const admin = createAdminSupabaseClient();
  const query = id
    ? admin.from("team_members").update(input).eq("id", id).select("*").single<TeamMember>()
    : admin.from("team_members").insert(input).select("*").single<TeamMember>();
  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save team member");
  return data;
}

export async function adminListTechnologies(): Promise<Technology[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("technologies")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Technology[];
}

export async function adminUpsertTechnology(
  input: TechnologyInput,
  id?: string
): Promise<Technology> {
  const admin = createAdminSupabaseClient();
  const query = id
    ? admin.from("technologies").update(input).eq("id", id).select("*").single<Technology>()
    : admin.from("technologies").insert(input).select("*").single<Technology>();
  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save technology");
  return data;
}

export async function adminListTestimonials(): Promise<Testimonial[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Testimonial[];
}

export async function adminUpsertTestimonial(
  input: TestimonialInput,
  id?: string
): Promise<Testimonial> {
  const admin = createAdminSupabaseClient();
  const query = id
    ? admin.from("testimonials").update(input).eq("id", id).select("*").single<Testimonial>()
    : admin.from("testimonials").insert(input).select("*").single<Testimonial>();
  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save testimonial");
  return data;
}

export async function adminListArticles(): Promise<Article[]> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Article[];
}

export async function adminUpsertArticle(
  input: ArticleInput,
  id?: string
): Promise<Article> {
  const admin = createAdminSupabaseClient();
  const row = {
    ...input,
    published_at: input.is_published ? new Date().toISOString() : null,
  };
  const query = id
    ? admin.from("articles").update(row).eq("id", id).select("*").single<Article>()
    : admin.from("articles").insert(row).select("*").single<Article>();
  const { data, error } = await query;
  if (error || !data) throw new Error(error?.message || "Failed to save article");
  return data;
}

export async function adminUpdateSiteSettings(
  input: Partial<SiteSettings>
): Promise<SiteSettings> {
  const admin = createAdminSupabaseClient();
  const { data, error } = await admin
    .from("site_settings")
    .update(input)
    .eq("id", 1)
    .select("*")
    .single<SiteSettings>();
  if (error || !data) throw new Error(error?.message || "Failed to update settings");
  return data;
}
