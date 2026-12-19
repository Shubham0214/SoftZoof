"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Archive,
  Briefcase,
  CheckCircle2,
  Cpu,
  Eye,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquareQuote,
  Plus,
  Search,
  Settings,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import type {
  Article,
  Inquiry,
  Project,
  Service,
  SiteSettings,
  TeamMember,
  Technology,
  Testimonial,
} from "@backend/types/domain";
import {
  INQUIRY_STATUSES,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from "@backend/validation/schemas";
import { createBrowserSupabaseClient } from "@backend/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Label, Textarea } from "@/components/ui/input";
import { cn, formatDate, slugify } from "@/lib/utils";

type TabId =
  | "overview"
  | "projects"
  | "services"
  | "team"
  | "technologies"
  | "testimonials"
  | "articles"
  | "inquiries"
  | "media"
  | "settings";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "inquiries", label: "Inquiries", icon: Inbox },
  { id: "services", label: "Services", icon: Briefcase },
  { id: "team", label: "Team", icon: Users },
  { id: "technologies", label: "Technologies", icon: Cpu },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "articles", label: "Insights", icon: FileText },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "settings", label: "Website Settings", icon: Settings },
];

interface MediaItem {
  name: string;
  id?: string;
  created_at?: string;
  url: string;
}

interface OverviewStats {
  totalProjects: number;
  publishedProjects: number;
  totalServices: number;
  totalTeamMembers: number;
  totalArticles: number;
  totalInquiries: number;
  newInquiries: number;
  totalTestimonials: number;
}

export function AdminDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState<TabId>("overview");
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [page, setPage] = React.useState(1);
  const PAGE_SIZE = 8;

  const [overview, setOverview] = React.useState<OverviewStats | null>(null);
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [services, setServices] = React.useState<Service[]>([]);
  const [team, setTeam] = React.useState<TeamMember[]>([]);
  const [technologies, setTechnologies] = React.useState<Technology[]>([]);
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>([]);
  const [articles, setArticles] = React.useState<Article[]>([]);
  const [inquiries, setInquiries] = React.useState<Inquiry[]>([]);
  const [media, setMedia] = React.useState<MediaItem[]>([]);
  const [settings, setSettings] = React.useState<SiteSettings | null>(null);

  // Project editor state
  const [editingProject, setEditingProject] = React.useState<Partial<Project> | null>(null);
  // Team editor state
  const [editingMember, setEditingMember] = React.useState<Partial<TeamMember> | null>(null);
  // Article editor state
  const [editingArticle, setEditingArticle] = React.useState<Partial<Article> | null>(null);
  // Technology editor state
  const [newTechName, setNewTechName] = React.useState("");
  const [newTechCategory, setNewTechCategory] = React.useState<Technology["category"]>("frontend");
  // Testimonial editor state
  const [editingTestimonial, setEditingTestimonial] = React.useState<Partial<Testimonial> | null>(null);

  const loadResource = React.useCallback(async (tab: TabId) => {
    try {
      const endpoint = tab === "articles" ? "articles" : tab;
      const res = await fetch(`/api/admin/${endpoint}`);
      const json = (await res.json()) as { ok: boolean; data?: unknown; error?: string };
      if (!res.ok || !json.ok) {
        toast.error(json.error || `Failed to load ${tab}`);
        return;
      }
      switch (tab) {
        case "overview":
          setOverview(json.data as OverviewStats);
          break;
        case "projects":
          setProjects(json.data as Project[]);
          break;
        case "services":
          setServices(json.data as Service[]);
          break;
        case "team":
          setTeam(json.data as TeamMember[]);
          break;
        case "technologies":
          setTechnologies(json.data as Technology[]);
          break;
        case "testimonials":
          setTestimonials(json.data as Testimonial[]);
          break;
        case "articles":
          setArticles(json.data as Article[]);
          break;
        case "inquiries":
          setInquiries(json.data as Inquiry[]);
          break;
        case "media":
          setMedia(json.data as MediaItem[]);
          break;
        case "settings":
          setSettings(json.data as SiteSettings);
          break;
      }
    } catch {
      toast.error(`Network error loading ${tab}`);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleTabChange = (nextTab: TabId) => {
    setSearch("");
    setPage(1);
    setLoading(true);
    setActiveTab(nextTab);
  };

  React.useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadResource(activeTab);
    };
    void run();
    return () => {
      active = false;
    };
  }, [activeTab, loadResource]);

  const handleSignOut = async () => {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const saveRecord = async (resource: string, payload: unknown, id?: string) => {
    const res = await fetch(`/api/admin/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, payload }),
    });
    const json = (await res.json()) as { ok: boolean; error?: string };
    if (!res.ok || !json.ok) {
      toast.error(json.error || "Failed to save record");
      return false;
    }
    toast.success("Saved successfully");
    await loadResource(activeTab);
    return true;
  };

  const deleteRecord = async (resource: string, id: string) => {
    const res = await fetch(`/api/admin/${resource}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = (await res.json()) as { ok: boolean; error?: string };
    if (!res.ok || !json.ok) {
      toast.error(json.error || "Delete failed");
      return;
    }
    toast.success("Deleted");
    await loadResource(activeTab);
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/admin/media", { method: "POST", body: formData });
    const json = (await res.json()) as { ok: boolean; error?: string };
    if (!res.ok || !json.ok) {
      toast.error(json.error || "Upload failed");
      return;
    }
    toast.success("Uploaded to media library");
    await loadResource("media");
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.industry.toLowerCase().includes(search.toLowerCase())
  );
  const paginatedProjects = filteredProjects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalProjectPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));

  return (
    <div className="flex min-h-screen bg-[#FFFFFF] text-[#111827]">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#1F2937] bg-[#111827] p-5 text-[#FFFFFF] lg:flex">
        <div>
          <Link href="/" className="flex items-center px-2">
            <Image
              src="/images/softzoof-logo-white.png"
              alt="SoftZoof"
              width={136}
              height={28}
              className="h-6 w-auto object-contain"
            />
          </Link>

          <nav className="mt-8 space-y-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                    active
                      ? "bg-[#0052CC] text-white font-semibold"
                      : "text-[#A4A9AD] hover:bg-[#1F2937] hover:text-[#FFFFFF]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#1F2937] pt-4 space-y-3">
          <p className="truncate px-2 font-mono text-xs text-[#4B5563]">
            {adminEmail}
          </p>
          <Button
            type="button"
            variant="outline-dark"
            size="sm"
            className="w-full"
            onClick={handleSignOut}
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 overflow-x-hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E5E9] bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-xl font-bold capitalize">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <select
              aria-label="Admin section"
              value={activeTab}
              onChange={(e) => handleTabChange(e.target.value as TabId)}
              className="h-9 rounded-lg border border-[#E2E5E9] bg-white px-3 text-xs lg:hidden"
            >
              {TABS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <Button asChild size="sm" variant="outline">
              <Link href="/" target="_blank">
                <Eye className="h-3.5 w-3.5" /> View Site
              </Link>
            </Button>
          </div>
        </header>

        <main className="p-6 lg:p-8">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-[#4B5563]" />
            </div>
          ) : (
            <>
              {/* OVERVIEW */}
              {activeTab === "overview" && overview && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "Total Projects", value: overview.totalProjects, sub: `${overview.publishedProjects} published` },
                    { label: "New Inquiries", value: overview.newInquiries, sub: `${overview.totalInquiries} total leads` },
                    { label: "Active Services", value: overview.totalServices, sub: "Core studio offerings" },
                    { label: "Insights Articles", value: overview.totalArticles, sub: `${overview.totalTeamMembers} team profiles` },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[#E2E5E9] bg-white p-6"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-[#4B5563]">
                        {stat.label}
                      </p>
                      <p className="mt-2 font-heading text-3xl font-bold text-[#111827]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-[#4B5563]">{stat.sub}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* PROJECTS */}
              {activeTab === "projects" && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="relative w-full max-w-xs">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-[#4B5563]" />
                      <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search projects..."
                        className="pl-9"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() =>
                        setEditingProject({
                          title: "",
                          slug: "",
                          short_description: "",
                          industry: "",
                          project_type: "Web Applications",
                          status: "Draft",
                          is_published: false,
                          is_featured: false,
                          sort_order: projects.length + 1,
                          features: [],
                          verified_outcomes: [],
                          team_contributions: [],
                        })
                      }
                    >
                      <Plus className="h-4 w-4" /> New Project
                    </Button>
                  </div>

                  {editingProject && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const ok = await saveRecord("projects", editingProject, editingProject.id);
                        if (ok) setEditingProject(null);
                      }}
                      className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-4"
                    >
                      <h2 className="font-heading text-lg font-bold">
                        {editingProject.id ? `Edit ${editingProject.title}` : "Create Project"}
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label>Title</Label>
                          <Input
                            required
                            value={editingProject.title ?? ""}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                title: e.target.value,
                                slug: p?.id ? p.slug : slugify(e.target.value),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <Label>Slug</Label>
                          <Input
                            required
                            value={editingProject.slug ?? ""}
                            onChange={(e) =>
                              setEditingProject((p) => ({ ...p, slug: e.target.value }))
                            }
                          />
                        </div>
                        <div>
                          <Label>Industry</Label>
                          <Input
                            required
                            value={editingProject.industry ?? ""}
                            onChange={(e) =>
                              setEditingProject((p) => ({ ...p, industry: e.target.value }))
                            }
                          />
                        </div>
                        <div>
                          <Label>Category</Label>
                          <select
                            value={editingProject.project_type ?? "Web Applications"}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                project_type: e.target.value as Project["project_type"],
                              }))
                            }
                            className="flex h-11 w-full rounded-xl border border-[#E2E5E9] bg-white px-3 text-sm"
                          >
                            {PROJECT_CATEGORIES.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label>Status</Label>
                          <select
                            value={editingProject.status ?? "Draft"}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                status: e.target.value as Project["status"],
                              }))
                            }
                            className="flex h-11 w-full rounded-xl border border-[#E2E5E9] bg-white px-3 text-sm"
                          >
                            {PROJECT_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label>Cover Image URL</Label>
                          <Input
                            value={editingProject.cover_image_url ?? ""}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                cover_image_url: e.target.value || null,
                              }))
                            }
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Short Description</Label>
                        <Textarea
                          required
                          value={editingProject.short_description ?? ""}
                          onChange={(e) =>
                            setEditingProject((p) => ({
                              ...p,
                              short_description: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div>
                        <Label>Overview</Label>
                        <Textarea
                          value={editingProject.overview ?? ""}
                          onChange={(e) =>
                            setEditingProject((p) => ({ ...p, overview: e.target.value }))
                          }
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-6">
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={Boolean(editingProject.is_published)}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                is_published: e.target.checked,
                              }))
                            }
                          />
                          Published
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={Boolean(editingProject.is_featured)}
                            onChange={(e) =>
                              setEditingProject((p) => ({
                                ...p,
                                is_featured: e.target.checked,
                              }))
                            }
                          />
                          Featured on Homepage
                        </label>
                      </div>
                      <div className="flex gap-3">
                        <Button type="submit" variant="primary">Save Project</Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setEditingProject(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  )}

                  <div className="overflow-x-auto rounded-2xl border border-[#E2E5E9] bg-white">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#E2E5E9] bg-[#FFFFFF] font-mono text-xs uppercase text-[#4B5563]">
                        <tr>
                          <th className="p-4">Title</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Visibility</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F4F5F7]">
                        {paginatedProjects.map((project) => (
                          <tr key={project.id}>
                            <td className="p-4 font-semibold">{project.title}</td>
                            <td className="p-4 text-[#4B5563]">{project.project_type}</td>
                            <td className="p-4">
                              <Badge variant="light">{project.status}</Badge>
                            </td>
                            <td className="p-4">
                              <Badge variant={project.is_published ? "success" : "outline"}>
                                {project.is_published ? "Published" : "Draft"}
                              </Badge>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingProject(project)}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  saveRecord(
                                    "projects",
                                    { ...project, is_published: !project.is_published },
                                    project.id
                                  )
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {project.is_published ? "Unpublish" : "Publish"}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  saveRecord(
                                    "projects",
                                    { ...project, status: "Archived", is_published: false },
                                    project.id
                                  )
                                }
                              >
                                <Archive className="h-3.5 w-3.5" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {totalProjectPages > 1 && (
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                      >
                        Prev
                      </Button>
                      <span className="font-mono text-xs text-[#4B5563]">
                        Page {page} of {totalProjectPages}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={page >= totalProjectPages}
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* INQUIRIES */}
              {activeTab === "inquiries" && (
                <div className="space-y-4">
                  {inquiries.length === 0 ? (
                    <div className="rounded-2xl border border-[#E2E5E9] bg-white p-10 text-center text-sm text-[#4B5563]">
                      No inquiries received yet.
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="font-heading text-lg font-bold">
                              {inq.name} · {inq.email}
                            </h3>
                            <p className="font-mono text-xs text-[#4B5563]">
                              {inq.company || "Individual"} · {inq.country} ·{" "}
                              {inq.project_type} · {inq.budget_currency}{" "}
                              {inq.budget_range} · {formatDate(inq.created_at)}
                            </p>
                          </div>
                          <select
                            aria-label="Inquiry status"
                            value={inq.status}
                            onChange={(e) =>
                              saveRecord(
                                "inquiries",
                                {
                                  status: e.target.value,
                                  internal_notes: inq.internal_notes,
                                },
                                inq.id
                              )
                            }
                            className="h-9 rounded-lg border border-[#E2E5E9] bg-white px-3 text-xs font-medium"
                          >
                            {INQUIRY_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                        <p className="text-sm leading-relaxed text-[#4B5563]">
                          {inq.description}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TEAM */}
              {activeTab === "team" && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <Button
                      variant="primary"
                      onClick={() =>
                        setEditingMember({
                          name: "",
                          slug: "",
                          designation: "",
                          bio: "",
                          specializations: [],
                          skills: [],
                          featured_project_slugs: [],
                          is_founder: false,
                          is_active: true,
                          sort_order: team.length + 1,
                        })
                      }
                    >
                      <Plus className="h-4 w-4" /> Add Team Member
                    </Button>
                  </div>

                  {editingMember && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const ok = await saveRecord("team", editingMember, editingMember.id);
                        if (ok) setEditingMember(null);
                      }}
                      className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label>Full Name</Label>
                          <Input
                            required
                            value={editingMember.name ?? ""}
                            onChange={(e) =>
                              setEditingMember((m) => ({
                                ...m,
                                name: e.target.value,
                                slug: m?.id ? m.slug : slugify(e.target.value),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <Label>Designation</Label>
                          <Input
                            required
                            value={editingMember.designation ?? ""}
                            onChange={(e) =>
                              setEditingMember((m) => ({ ...m, designation: e.target.value }))
                            }
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Bio</Label>
                        <Textarea
                          required
                          value={editingMember.bio ?? ""}
                          onChange={(e) =>
                            setEditingMember((m) => ({ ...m, bio: e.target.value }))
                          }
                        />
                      </div>
                      <div className="flex gap-3">
                        <Button type="submit" variant="primary">Save Member</Button>
                        <Button type="button" variant="outline" onClick={() => setEditingMember(null)}>Cancel</Button>
                      </div>
                    </form>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    {team.map((m) => (
                      <div key={m.id} className="rounded-2xl border border-[#E2E5E9] bg-white p-6 flex justify-between items-start">
                        <div>
                          <h3 className="font-heading font-bold">{m.name}</h3>
                          <p className="text-xs text-[#4B5563]">{m.designation}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => setEditingMember(m)}>Edit</Button>
                          <Button size="sm" variant="ghost" onClick={() => deleteRecord("team", m.id)}>
                            <Trash2 className="h-3.5 w-3.5 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SERVICES */}
              {activeTab === "services" && (
                <div className="grid gap-4 md:grid-cols-2">
                  {services.map((srv) => (
                    <div key={srv.id} className="rounded-2xl border border-[#E2E5E9] bg-white p-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-heading font-bold">{srv.title}</h3>
                        <p className="mt-1 text-xs text-[#4B5563]">{srv.short_description}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          saveRecord("services", { ...srv, is_published: !srv.is_published }, srv.id)
                        }
                      >
                        {srv.is_published ? "Published" : "Hidden"}
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {/* TECHNOLOGIES */}
              {activeTab === "technologies" && (
                <div className="space-y-6">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!newTechName.trim()) return;
                      const ok = await saveRecord("technologies", {
                        name: newTechName.trim(),
                        slug: slugify(newTechName),
                        category: newTechCategory,
                        is_featured: true,
                        sort_order: technologies.length + 1,
                      });
                      if (ok) setNewTechName("");
                    }}
                    className="flex flex-wrap gap-3 rounded-2xl border border-[#E2E5E9] bg-white p-5"
                  >
                    <Input
                      placeholder="Technology name (e.g. GraphQL)"
                      value={newTechName}
                      onChange={(e) => setNewTechName(e.target.value)}
                      className="max-w-xs"
                    />
                    <select
                      value={newTechCategory}
                      onChange={(e) => setNewTechCategory(e.target.value as Technology["category"])}
                      className="h-11 rounded-xl border border-[#E2E5E9] bg-white px-3 text-sm"
                    >
                      {["frontend", "backend", "database", "cloud", "mobile", "ai", "design", "devops"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <Button type="submit" variant="primary">Add Technology</Button>
                  </form>

                  <div className="flex flex-wrap gap-3">
                    {technologies.map((tech) => (
                      <div key={tech.id} className="flex items-center gap-2 rounded-xl border border-[#E2E5E9] bg-white px-4 py-2 text-sm">
                        <span className="font-medium">{tech.name}</span>
                        <span className="font-mono text-xs text-[#4B5563]">({tech.category})</span>
                        <button type="button" onClick={() => deleteRecord("technologies", tech.id)} aria-label="Delete technology">
                          <Trash2 className="h-3.5 w-3.5 text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TESTIMONIALS */}
              {activeTab === "testimonials" && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <Button
                      variant="primary"
                      onClick={() =>
                        setEditingTestimonial({
                          author_name: "",
                          author_role: "",
                          company: "",
                          quote: "",
                          is_published: false,
                          is_featured: false,
                          sort_order: testimonials.length + 1,
                        })
                      }
                    >
                      <Plus className="h-4 w-4" /> Add Verified Testimonial
                    </Button>
                  </div>
                  {editingTestimonial && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const ok = await saveRecord("testimonials", editingTestimonial, editingTestimonial.id);
                        if (ok) setEditingTestimonial(null);
                      }}
                      className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-3">
                        <Input placeholder="Author Name" required value={editingTestimonial.author_name ?? ""} onChange={(e) => setEditingTestimonial((t) => ({ ...t, author_name: e.target.value }))} />
                        <Input placeholder="Role" required value={editingTestimonial.author_role ?? ""} onChange={(e) => setEditingTestimonial((t) => ({ ...t, author_role: e.target.value }))} />
                        <Input placeholder="Company" required value={editingTestimonial.company ?? ""} onChange={(e) => setEditingTestimonial((t) => ({ ...t, company: e.target.value }))} />
                      </div>
                      <Textarea placeholder="Verified client quote..." required value={editingTestimonial.quote ?? ""} onChange={(e) => setEditingTestimonial((t) => ({ ...t, quote: e.target.value }))} />
                      <div className="flex gap-3">
                        <Button type="submit" variant="primary">Save Testimonial</Button>
                        <Button type="button" variant="outline" onClick={() => setEditingTestimonial(null)}>Cancel</Button>
                      </div>
                    </form>
                  )}
                  <div className="grid gap-4 md:grid-cols-2">
                    {testimonials.map((t) => (
                      <div key={t.id} className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-3">
                        <p className="text-sm">&ldquo;{t.quote}&rdquo;</p>
                        <div className="flex items-center justify-between text-xs text-[#4B5563]">
                          <span>{t.author_name} · {t.company}</span>
                          <Button size="sm" variant="outline" onClick={() => saveRecord("testimonials", { ...t, is_published: !t.is_published }, t.id)}>
                            {t.is_published ? "Published" : "Draft"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ARTICLES / INSIGHTS */}
              {activeTab === "articles" && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <Button
                      variant="primary"
                      onClick={() =>
                        setEditingArticle({
                          title: "",
                          slug: "",
                          excerpt: "",
                          content: "",
                          tags: [],
                          reading_time_minutes: 5,
                          is_published: false,
                        })
                      }
                    >
                      <Plus className="h-4 w-4" /> New Article
                    </Button>
                  </div>
                  {editingArticle && (
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const ok = await saveRecord("articles", editingArticle, editingArticle.id);
                        if (ok) setEditingArticle(null);
                      }}
                      className="rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-4"
                    >
                      <Input placeholder="Article Title" required value={editingArticle.title ?? ""} onChange={(e) => setEditingArticle((a) => ({ ...a, title: e.target.value, slug: a?.id ? a.slug : slugify(e.target.value) }))} />
                      <Input placeholder="Slug" required value={editingArticle.slug ?? ""} onChange={(e) => setEditingArticle((a) => ({ ...a, slug: e.target.value }))} />
                      <Textarea placeholder="Excerpt" required value={editingArticle.excerpt ?? ""} onChange={(e) => setEditingArticle((a) => ({ ...a, excerpt: e.target.value }))} />
                      <Textarea rows={8} placeholder="Markdown content..." required value={editingArticle.content ?? ""} onChange={(e) => setEditingArticle((a) => ({ ...a, content: e.target.value }))} />
                      <div className="flex gap-3">
                        <Button type="submit" variant="primary">Save Article</Button>
                        <Button type="button" variant="outline" onClick={() => setEditingArticle(null)}>Cancel</Button>
                      </div>
                    </form>
                  )}
                  <div className="space-y-3">
                    {articles.map((art) => (
                      <div key={art.id} className="flex items-center justify-between rounded-2xl border border-[#E2E5E9] bg-white p-5">
                        <div>
                          <h3 className="font-heading font-bold">{art.title}</h3>
                          <p className="text-xs text-[#4B5563]">{art.slug}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => setEditingArticle(art)}>Edit</Button>
                          <Button size="sm" variant="outline" onClick={() => saveRecord("articles", { ...art, is_published: !art.is_published }, art.id)}>
                            {art.is_published ? "Published" : "Draft"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* MEDIA LIBRARY */}
              {activeTab === "media" && (
                <div className="space-y-6">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white">
                    <Upload className="h-4 w-4" /> Upload Image / Video
                    <input type="file" accept="image/*,video/*" className="hidden" onChange={handleMediaUpload} />
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {media.map((item) => (
                      <div key={item.name} className="rounded-2xl border border-[#E2E5E9] bg-white p-4 space-y-2">
                        <p className="truncate font-mono text-xs">{item.name}</p>
                        <div className="flex justify-between gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              void navigator.clipboard.writeText(item.url);
                              toast.success("URL copied");
                            }}
                          >
                            Copy URL
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => deleteRecord("media", item.name)}>
                            <Trash2 className="h-3.5 w-3.5 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SETTINGS */}
              {activeTab === "settings" && settings && (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await saveRecord("settings", settings);
                  }}
                  className="max-w-2xl rounded-2xl border border-[#E2E5E9] bg-white p-6 space-y-4"
                >
                  <div>
                    <Label>Studio Name</Label>
                    <Input value={settings.studio_name} onChange={(e) => setSettings({ ...settings, studio_name: e.target.value })} />
                  </div>
                  <div>
                    <Label>Tagline</Label>
                    <Input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} />
                  </div>
                  <div>
                    <Label>Positioning</Label>
                    <Textarea value={settings.positioning} onChange={(e) => setSettings({ ...settings, positioning: e.target.value })} />
                  </div>
                  <div>
                    <Label>Contact Email</Label>
                    <Input type="email" value={settings.contact_email} onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })} />
                  </div>
                  <div>
                    <Label>Availability Status</Label>
                    <Input value={settings.availability_status} onChange={(e) => setSettings({ ...settings, availability_status: e.target.value })} />
                  </div>
                  <Button type="submit" variant="primary">Save Website Settings</Button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
