import type { MetadataRoute } from "next";
import {
  getActiveTeamMembers,
  getPublishedArticles,
  getPublishedProjects,
  getPublishedServices,
} from "@backend/repositories/public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://softzoof.com";

  const [projects, services, team, articles] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(),
    getActiveTeamMembers(),
    getPublishedArticles(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/work",
    "/team",
    "/process",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/work/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(s.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const teamRoutes = team.map((m) => ({
    url: `${baseUrl}/team/${m.slug}`,
    lastModified: new Date(m.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: new Date(a.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...serviceRoutes,
    ...teamRoutes,
    ...articleRoutes,
  ];
}
