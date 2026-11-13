import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { modules, tracks } from "@/lib/academy";
import { divisions, reports } from "@/lib/research";
import { legalDocs } from "@/lib/legal";
import { universities, universitySlug } from "@/lib/universities";
import { getChapter } from "@/lib/chapters";
import { getPresence } from "@/lib/presence";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");
  const present = new Set((await getPresence()).shorts);

  const staticPaths = [
    "",
    "/about",
    "/about/governance",
    "/about/partners",
    "/about/blog",
    "/about/contact",
    "/academy",
    "/academy/fundamentals",
    "/academy/tracks",
    "/academy/certifications",
    "/build",
    "/build/labs",
    "/build/hackathons",
    "/build/demo-day",
    "/research",
    "/research/divisions",
    "/research/reports",
    "/chapters",
    "/chapters/start",
    "/talent",
    "/talent/students",
    "/talent/companies",
    "/login",
    "/signup",
  ];

  const dynamicPaths = [
    ...modules.map((m) => `/academy/fundamentals/${m.slug}`),
    ...tracks.map((t) => `/academy/tracks/${t.slug}`),
    ...divisions.map((d) => `/research/divisions/${d.slug}`),
    ...reports.map((r) => `/research/reports/${r.slug}`),
    ...legalDocs.map((d) => `/legal/${d.slug}`),
    // Solo chapters con presencia SSBA (las demás llevan noindex).
    ...universities
      .map(universitySlug)
      .filter((slug) => getChapter(slug, present)?.status !== "sin-presencia")
      .map((slug) => `/chapters/${slug}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
