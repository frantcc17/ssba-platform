/** Datos de la Home. Separados de los componentes para editarlos en un solo sitio. */

/** Perfil oficial de LinkedIn de SSBA. Único sitio donde se define esta URL. */
export const LINKEDIN_URL =
  "https://www.linkedin.com/company/spanish-students-blockchain-association/home/?viewAsMember=true";

export const whatIsSSBA =
  "SSBA es la asociación que conecta a los estudiantes universitarios de España interesados en blockchain. Ofrecemos formación, proyectos reales, investigación y una comunidad nacional — sea cual sea tu carrera.";

export const benefits = [
  {
    title: "Aprende desde cero",
    text: "Formación blockchain estructurada, independientemente de tu carrera.",
  },
  {
    title: "Construye de verdad",
    text: "Labs, hackathons y proyectos con impacto real, no solo teoría.",
  },
  {
    title: "Conecta con la industria",
    text: "Empresas, partners y oportunidades de prácticas y empleo.",
  },
  {
    title: "Demuestra lo que haces",
    text: "Credenciales verificables que se acumulan en tu SSBA Passport.",
  },
] as const;

/**
 * Chapters oficiales. `university` es el texto que se guarda en las charlas
 * propuestas (no cambiarlo sin migrar datos); `short` enlaza con
 * `universities.ts` y define la URL /chapters/[slug].
 */
export const chapters = [
  { university: "UAH", short: "UAH", city: "Alcalá", active: true },
  { university: "UCM", short: "UCM", city: "Madrid", active: true },
  { university: "UC3M", short: "UC3M", city: "Madrid", active: true },
  { university: "UAM", short: "UAM", city: "Madrid", active: true },
  { university: "URJC", short: "URJC", city: "Madrid", active: true },
  { university: "Universidad Europea", short: "UEM", city: "Madrid", active: true },
  { university: "Comillas", short: "Comillas", city: "Madrid", active: false },
  { university: "IE", short: "IE", city: "Madrid", active: false },
  { university: "UV", short: "UV", city: "Valencia", active: false },
] as const;

export const partnerTiers = [
  "Education",
  "Industry",
  "Protocol",
  "Research",
  "Institutional",
  "Technology",
] as const;

export type NewsItem = {
  category: "Research" | "University Tour" | "Hackathon";
  title: string;
  summary: string;
  /** "YYYY-MM". Si es posterior al mes actual, se muestra como "Próximamente". */
  date: string;
  href: string;
};

/** Novedades de la Home y de Blog & Noticias. Se ordenan solas por fecha. */
export const news: NewsItem[] = [
  {
    category: "University Tour",
    title: "SSBA aterriza en la UAH",
    summary: "Arranca el University Tour 2026/27 en la Universidad de Alcalá.",
    date: "2026-10",
    href: "/chapters/uah",
  },
  {
    category: "Research",
    title: "En marcha: The State of Tokenization in Spain 2027",
    summary: "La división de Tokenization prepara su primer report. Buscamos colaboradores.",
    date: "2026-04",
    href: "/research/reports/state-of-tokenization-spain-2027",
  },
  {
    category: "Hackathon",
    title: "National Blockchain & Tech Hackathon",
    summary: "Hackathon nacional junto a asociaciones de IA, programación y finanzas.",
    date: "2027-04",
    href: "/build/hackathons",
  },
];

/**
 * Publicaciones de LinkedIn de SSBA replicadas en Blog & Noticias.
 * No hay integración automática con la API de LinkedIn (requiere una app
 * aprobada por LinkedIn), así que esta lista se mantiene a mano: cuando
 * se publique algo nuevo en LinkedIn, se copia aquí. `url` debe apuntar
 * al post concreto si se tiene el enlace; si no, se deja LINKEDIN_URL.
 */
export const linkedinPosts = [
  {
    date: "Sep 2026",
    text:
      "🚀 Arrancamos el curso con nuevos chapters universitarios y el itinerario de Blockchain Fundamentals actualizado. ¡Bienvenidos a toda la nueva generación SSBA!",
    url: LINKEDIN_URL,
  },
  {
    date: "Jun 2026",
    text:
      "Cerramos la temporada de hackathons con récord de participación. Gracias a todos los equipos, mentores y partners que lo hicieron posible 🙌",
    url: LINKEDIN_URL,
  },
  {
    date: "Abr 2026",
    text:
      "Arrancamos un nuevo report de Research: 'The State of Tokenization in Spain 2027'. ¿Quieres participar? Únete a la división de Tokenization.",
    url: LINKEDIN_URL,
  },
] as const;
