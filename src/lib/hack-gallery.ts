/**
 * Galería de SSBA Hack: cada hackathon en el que ha participado una
 * delegación de SSBA. Lista editada a mano (sin integración externa) —
 * añade aquí cada edición con sus datos reales.
 *
 * `image` es opcional: sin ella la tarjeta muestra un degradado de marca.
 * `won` es `null` mientras no haya resultado que anunciar.
 */
export type HackathonEntry = {
  slug: string;
  name: string;
  date: string; // "Abr 2026"
  location?: string;
  image?: string;
  won: boolean | null;
  /** Detalle del resultado, ej. "1er puesto", "Finalistas", "Mención especial". */
  result?: string;
  githubUrl?: string;
  /** Vídeo demo (YouTube/Vimeo, enlace normal — se embebe si es de YouTube). */
  videoUrl?: string;
  collaborators: string[];
  description?: string;
};

export const hackathonGallery: HackathonEntry[] = [];

export const getHackathon = (slug: string) => hackathonGallery.find((h) => h.slug === slug);
