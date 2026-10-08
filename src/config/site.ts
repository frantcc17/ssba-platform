export const siteConfig = {
  name: "SSBA",
  title: "Spanish Students Blockchain Association",
  description:
    "La puerta de entrada al blockchain para estudiantes universitarios en España. Aprende, construye y conecta.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ssba.es",
  dashboardUrl: "/dashboard",
} as const;

export type SiteConfig = typeof siteConfig;
