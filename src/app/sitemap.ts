import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { modules, tracks } from "@/lib/academy";
import { divisions, reports } from "@/lib/research";
import { legalDocs } from "@/lib/legal";
import { universities, universitySlug } from "@/lib/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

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
    ...universities.map((u) => `/chapters/${universitySlug(u)}`),
  ];

  return [...staticPaths, ...dynamicPaths].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
