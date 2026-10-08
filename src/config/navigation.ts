import type { NavItem } from "@/types";

/** Navegación principal (siempre visible arriba): Academy, Build, Research. */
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
    title: "Build",
    href: "/build",
    children: [
      { title: "SSBA Labs", href: "/build/labs" },
      { title: "Hackathons", href: "/build/hackathons" },
      { title: "Demo Day", href: "/build/demo-day" },
    ],
  },
  {
    title: "Research",
    href: "/research",
    children: [
      { title: "Divisiones", href: "/research/divisions" },
      { title: "Reports", href: "/research/reports" },
    ],
  },
];

/** Resto de secciones (dentro del menú ☰). */
export const moreNav: NavItem[] = [
  {
    title: "Chapters",
    href: "/chapters",
    children: [
      { title: "Mapa de chapters", href: "/chapters" },
      { title: "Crear un chapter", href: "/chapters/start" },
    ],
  },
  {
    title: "Talent",
    href: "/talent",
    children: [
      { title: "Para estudiantes", href: "/talent/students" },
      { title: "Para empresas", href: "/talent/companies" },
    ],
  },
  {
    title: "About",
    href: "/about",
    children: [
      { title: "Gobernanza", href: "/about/governance" },
      { title: "Partners", href: "/about/partners" },
      { title: "Blog & Noticias", href: "/about/blog" },
      { title: "Contacto", href: "/about/contact" },
    ],
  },
];

/** Navegación del dashboard privado. */
export const dashboardNav: NavItem[] = [
  { title: "Perfil", href: "/dashboard/profile" },
  { title: "Passport", href: "/dashboard/passport" },
  { title: "Miembros", href: "/dashboard/members" },
  { title: "Mis cursos", href: "/dashboard/courses" },
  { title: "Certificados", href: "/dashboard/certificates" },
  { title: "Labs & proyectos", href: "/dashboard/projects" },
  { title: "Research", href: "/dashboard/research" },
  { title: "Chapters", href: "/dashboard/chapters" },
  { title: "Oportunidades", href: "/dashboard/opportunities" },
  { title: "Eventos", href: "/dashboard/events" },
  { title: "Red de Alumni", href: "/dashboard/alumni" },
];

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
