import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { AuthError, requireAdmin } from "@backend/lib/auth";
import { createAdminSupabaseClient } from "@backend/lib/supabase";
import {
  adminDeleteProject,
  adminListArticles,
  adminListInquiries,
  adminListProjects,
  adminListServices,
  adminListTeam,
  adminListTechnologies,
  adminListTestimonials,
  adminUpdateInquiry,
  adminUpdateSiteSettings,
  adminUpsertArticle,
  adminUpsertProject,
  adminUpsertService,
  adminUpsertTeamMember,
  adminUpsertTechnology,
  adminUpsertTestimonial,
  getAdminOverviewStats,
} from "@backend/repositories/admin";
import { getSiteSettings } from "@backend/repositories/public";
import {
  articleInputSchema,
  inquiryUpdateSchema,
  projectInputSchema,
  serviceInputSchema,
  siteSettingsInputSchema,
  teamMemberInputSchema,
  technologyInputSchema,
  testimonialInputSchema,
} from "@backend/validation/schemas";

function handleApiError(err: unknown) {
  if (err instanceof AuthError) {
    return NextResponse.json({ ok: false, error: err.message }, { status: err.status });
  }
  const message = err instanceof Error ? err.message : "Unexpected server error";
  return NextResponse.json({ ok: false, error: message }, { status: 500 });
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const cookieStore = await cookies();
    await requireAdmin(cookieStore);
    const { resource } = await params;

    switch (resource) {
      case "overview":
        return NextResponse.json({ ok: true, data: await getAdminOverviewStats() });
      case "projects":
        return NextResponse.json({ ok: true, data: await adminListProjects() });
      case "services":
        return NextResponse.json({ ok: true, data: await adminListServices() });
      case "team":
        return NextResponse.json({ ok: true, data: await adminListTeam() });
      case "technologies":
        return NextResponse.json({ ok: true, data: await adminListTechnologies() });
      case "testimonials":
        return NextResponse.json({ ok: true, data: await adminListTestimonials() });
      case "articles":
        return NextResponse.json({ ok: true, data: await adminListArticles() });
      case "inquiries":
        return NextResponse.json({ ok: true, data: await adminListInquiries() });
      case "settings":
        return NextResponse.json({ ok: true, data: await getSiteSettings() });
      case "media": {
        const admin = createAdminSupabaseClient();
        const { data, error } = await admin.storage
          .from("portfolio-media")
          .list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } });
        if (error) throw new Error(error.message);
        const files = (data ?? []).map((file) => {
          const { data: pub } = admin.storage
            .from("portfolio-media")
            .getPublicUrl(file.name);
          return {
            name: file.name,
            id: file.id,
            created_at: file.created_at,
            url: pub.publicUrl,
          };
        });
        return NextResponse.json({ ok: true, data: files });
      }
      default:
        return NextResponse.json({ ok: false, error: "Unknown resource" }, { status: 404 });
    }
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const cookieStore = await cookies();
    await requireAdmin(cookieStore);
    const { resource } = await params;

    if (resource === "media") {
      const formData = await req.formData();
      const file = formData.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ ok: false, error: "Missing file" }, { status: 400 });
      }
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
      const admin = createAdminSupabaseClient();
      const { error } = await admin.storage
        .from("portfolio-media")
        .upload(safeName, file, { contentType: file.type, upsert: false });
      if (error) throw new Error(error.message);
      const { data: pub } = admin.storage
        .from("portfolio-media")
        .getPublicUrl(safeName);
      return NextResponse.json({
        ok: true,
        data: { name: safeName, url: pub.publicUrl },
      });
    }

    const body = (await req.json()) as { id?: string; payload?: unknown };
    const id = body.id;
    const raw = body.payload ?? body;

    switch (resource) {
      case "projects": {
        const parsed = projectInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertProject(parsed.data, id) });
      }
      case "services": {
        const parsed = serviceInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertService(parsed.data, id) });
      }
      case "team": {
        const parsed = teamMemberInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertTeamMember(parsed.data, id) });
      }
      case "technologies": {
        const parsed = technologyInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertTechnology(parsed.data, id) });
      }
      case "testimonials": {
        const parsed = testimonialInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertTestimonial(parsed.data, id) });
      }
      case "articles": {
        const parsed = articleInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpsertArticle(parsed.data, id) });
      }
      case "inquiries": {
        if (!id) return NextResponse.json({ ok: false, error: "Inquiry ID required" }, { status: 400 });
        const parsed = inquiryUpdateSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpdateInquiry(id, parsed.data) });
      }
      case "settings": {
        const parsed = siteSettingsInputSchema.safeParse(raw);
        if (!parsed.success) {
          return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message }, { status: 400 });
        }
        return NextResponse.json({ ok: true, data: await adminUpdateSiteSettings(parsed.data) });
      }
      default:
        return NextResponse.json({ ok: false, error: "Unknown resource" }, { status: 404 });
    }
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ resource: string }> }
) {
  try {
    const cookieStore = await cookies();
    await requireAdmin(cookieStore);
    const { resource } = await params;
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "Missing id" }, { status: 400 });
    }

    if (resource === "projects") {
      await adminDeleteProject(id);
      return NextResponse.json({ ok: true });
    }

    if (resource === "media") {
      const admin = createAdminSupabaseClient();
      const { error } = await admin.storage.from("portfolio-media").remove([id]);
      if (error) throw new Error(error.message);
      return NextResponse.json({ ok: true });
    }

    const tableMap: Record<string, string> = {
      services: "services",
      team: "team_members",
      technologies: "technologies",
      testimonials: "testimonials",
      articles: "articles",
      inquiries: "inquiries",
    };

    const table = tableMap[resource];
    if (!table) {
      return NextResponse.json({ ok: false, error: "Unsupported delete resource" }, { status: 400 });
    }

    const admin = createAdminSupabaseClient();
    const { error } = await admin.from(table).delete().eq("id", id);
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
