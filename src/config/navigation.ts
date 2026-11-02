import type { NavItem } from "@/types";

/** Navegación principal (barra superior, cada sección con su desplegable). */
export const mainNav: NavItem[] = [
  {
    title: "Academy",
    href: "/academy",
    children: [
      { title: "Blockchain Fundamentals", href: "/academy/fundamentals" },
      { title: "Itinerarios", href: "/academy/tracks" },
      { title: "Certificaciones", href: "/academy/certifications" },
    ],
  },
  {
    title: "Construye",
    href: "/build",
    children: [
      { title: "SSBA Labs", href: "/build/labs" },
      { title: "Hackathons", href: "/build/hackathons" },
      { title: "Demo Day", href: "/build/demo-day" },
    ],
  },
  {
    title: "Investiga",
    href: "/research",
    children: [
      { title: "Divisiones", href: "/research/divisions" },
      { title: "Informes", href: "/research/reports" },
    ],
  },
  {
    title: "Chapters",
    href: "/chapters",
    children: [
      { title: "Mapa de chapters", href: "/chapters" },
      { title: "Crear un chapter", href: "/chapters/start" },
    ],
  },
  {
    title: "Talento",
    href: "/talent",
    children: [
      { title: "Para estudiantes", href: "/talent/students" },
      { title: "Para empresas", href: "/talent/companies" },
    ],
  },
  {
    title: "Sobre SSBA",
    href: "/about",
    children: [
      { title: "Gobernanza", href: "/about/governance" },
      { title: "Partners", href: "/about/partners" },
      { title: "Blog & Noticias", href: "/about/blog" },
      { title: "Contacto", href: "/about/contact" },
    ],
  },
];

/**
 * Navegación del panel privado, agrupada en secciones como la de la web.
 * `icon` es el trazo (24×24, stroke) que se muestra junto a cada enlace.
 */
export const dashboardSections: NavItem[] = [
  {
    title: "Mi cuenta",
    href: "/dashboard",
    children: [
      { title: "Perfil", href: "/dashboard/profile", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
      { title: "Passport", href: "/dashboard/passport", icon: "M6 3h12v18H6zM9 7h6M9 17h6m-3-7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" },
      { title: "Certificados", href: "/dashboard/certificates", icon: "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-3 0-1 7 4-2 4 2-1-7" },
    ],
  },
  {
    title: "Aprender",
    href: "/dashboard/courses",
    children: [
      { title: "Mis cursos", href: "/dashboard/courses", icon: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Zm0 16a2 2 0 0 1 2-2h13" },
      { title: "Labs & proyectos", href: "/dashboard/projects", icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" },
      { title: "Research", href: "/dashboard/research", icon: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5" },
    ],
  },
  {
    title: "Comunidad",
    href: "/dashboard/members",
    children: [
      { title: "Miembros", href: "/dashboard/members", icon: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9a6 6 0 0 1 12 0m1-9a3 3 0 1 0 0-6m2 15a6 6 0 0 0-3-5.2" },
      { title: "Chapters", href: "/dashboard/chapters", icon: "M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6" },
      { title: "Eventos", href: "/dashboard/events", icon: "M4 6h16v15H4zM4 10h16M8 3v4m8-4v4" },
      { title: "Red de Alumni", href: "/dashboard/alumni", icon: "M2 9l10-5 10 5-10 5L2 9Zm4 2v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" },
    ],
  },
  {
    title: "Carrera",
    href: "/dashboard/opportunities",
    children: [
      { title: "Oportunidades", href: "/dashboard/opportunities", icon: "M4 7h16v13H4zM9 7V4h6v3M4 12h16" },
    ],
  },
];

/** Todos los enlaces del panel, sin agrupar. */
export const dashboardNav: NavItem[] = dashboardSections.flatMap((s) => s.children ?? []);

/**
 * Los tres pilares de la Home. Cada uno tiene su color de marca:
 * `color` para fondos/acentos, `ink` para el texto encima (contraste AA) y
 * `soft` para fondos claros.
 */
export const paths = [
  {
    key: "LEARN",
    title: "Aprende",
    verb: "aprender",
    href: "/academy",
    color: "#cf3b1b",
    ink: "#ffffff",
    soft: "#fdeee9",
    blurb:
      "Cursos y certificaciones para dominar Bitcoin y blockchain desde cero, a tu ritmo.",
  },
  {
    key: "BUILD",
    title: "Construye",
    verb: "construir",
    href: "/build",
    color: "#7c5cff",
    ink: "#ffffff",
    soft: "#f0ecff",
    blurb:
      "Labs, hackathons y Demo Day para pasar de la idea a un producto real con mentores del ecosistema.",
  },
  {
    key: "RESEARCH",
    title: "Investiga",
    verb: "investigar",
    href: "/research",
    color: "#57d9e0",
    ink: "#0d1b36",
    soft: "#e8fafb",
    blurb:
      "Divisiones y reports donde publicas análisis y contribuyes a la investigación abierta del sector.",
  },
] as const;
