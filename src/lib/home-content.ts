/** Datos de la Home. Separados de los componentes para editarlos en un solo sitio. */

/** Perfil oficial de LinkedIn de SSBA. Único sitio donde se define esta URL. */
export const LINKEDIN_URL =
  "https://www.linkedin.com/company/spanish-students-blockchain-association/";

/** Perfil oficial de Instagram de SSBA. */
export const INSTAGRAM_URL = "https://www.instagram.com/ssba.blockchain/";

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

export type Testimonial = {
  quote: string;
  name: string;
  /** Rol o contexto: "Estudiante de ADE · UAH", "Alumni · ahora en Bit2Me"... */
  role: string;
};

/**
 * Testimonios reales de miembros para la Home, con su permiso para publicar
 * nombre y cita. Mientras la lista esté vacía, la sección no se muestra.
 *
 * Ejemplo de entrada:
 * { quote: "Entré sin saber qué era una wallet y acabé en la final del hackathon.",
 *   name: "Nombre Apellido", role: "Ingeniería Informática · UC3M" },
 */
export const testimonials: Testimonial[] = [];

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
    title: "SSBA aterriza en la UC3M",
    summary: "El 26 de noviembre arranca el University Tour 2026/27 en la Universidad Carlos III de Madrid.",
    date: "2026-11",
    href: "/chapters/uc3m",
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
 * Publicaciones de la página de SSBA en LinkedIn: las recoge SociableKIT
 * (feed nº 25727025) y nuestro servidor las lee de su JSON público y las pinta
 * (ver lib/linkedin-feed.ts). Se puede cambiar con LINKEDIN_FEED_ID en Vercel.
 */
export const LINKEDIN_FEED_ID = process.env.LINKEDIN_FEED_ID || "25727025";
