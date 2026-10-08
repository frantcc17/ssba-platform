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

/** Los tres caminos de la Home (bajo el logo). */
export const paths = [
  {
    key: "LEARN",
    title: "Aprende",
    href: "/academy",
    color: "#2fa36b",
    blurb:
      "Cursos y certificaciones para dominar Bitcoin y blockchain desde cero, a tu ritmo.",
  },
  {
    key: "BUILD",
    title: "Construye",
    href: "/build",
    color: "#c0631b",
    blurb:
      "Labs, hackathons y Demo Day para pasar de la idea a un producto real con mentores del ecosistema.",
  },
  {
    key: "RESEARCH",
    title: "Investiga",
    href: "/research",
    color: "#3b6bff",
    blurb:
      "Divisiones y reports donde publicas análisis y contribuyes a la investigación abierta del sector.",
  },
] as const;
