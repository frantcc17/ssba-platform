/**
 * Galería de SSBA: fotos de los eventos que organizamos y a los que asistimos.
 * Se muestra en /about/gallery (por álbumes) y una selección en la Home.
 *
 * Cómo añadir un evento:
 *   1. Crea la carpeta public/images/galeria/<slug-del-evento>/ y guarda ahí
 *      las fotos (JPG o WebP, ~1600 px de ancho, < 400 KB cada una).
 *   2. Añade una entrada a `galleryAlbums` (el orden da igual: se ordenan por
 *      fecha, el más reciente primero). La primera foto es la portada.
 *   3. Solo fotos con permiso de las personas que salen (RGPD: derecho a la
 *      propia imagen); si alguien pide quitarla, se borra de aquí y del disco.
 *
 * Mientras la lista esté vacía, la Home no muestra fotos y la galería enseña
 * un aviso de "próximamente".
 */

export type GalleryKind = "organizado" | "asistido";

export type GalleryImage = {
  /** Ruta desde public/, p. ej. /images/galeria/the-merge-2026/01.jpg */
  src: string;
  /** Descripción para lectores de pantalla: qué se ve en la foto. */
  alt: string;
};

export type GalleryAlbum = {
  slug: string;
  title: string;
  /** "organizado" = evento de SSBA; "asistido" = fuimos como delegación. */
  kind: GalleryKind;
  /** Fecha del evento (primer día), "YYYY-MM-DD". */
  date: string;
  /** Ciudad o sede, p. ej. "Madrid" o "Universidad de Alcalá". */
  place: string;
  description?: string;
  photos: GalleryImage[];
};

export const galleryKindLabel: Record<GalleryKind, string> = {
  organizado: "Organizado por SSBA",
  asistido: "Asistimos",
};

const albums: GalleryAlbum[] = [
  // {
  //   slug: "university-tour-uah-2026",
  //   title: "University Tour",
  //   kind: "organizado",
  //   date: "2026-03-12",
  //   place: "Universidad de Alcalá",
  //   description: "Charla de introducción a blockchain para estudiantes de la UAH.",
  //   photos: [
  //     { src: "/images/galeria/university-tour-uah-2026/01.jpg",
  //       alt: "Estudiantes en la charla de SSBA en la Universidad de Alcalá" },
  //   ],
  // },
];

/** Álbumes con fotos, del más reciente al más antiguo. */
export const galleryAlbums: GalleryAlbum[] = albums
  .filter((a) => a.photos.length > 0)
  .sort((a, b) => b.date.localeCompare(a.date));

/** Selección para la Home: la portada de cada álbum, de los más recientes. */
export const galleryPhotos = galleryAlbums.map((a) => ({
  ...a.photos[0],
  caption: `${a.title} · ${a.place}`,
}));

/** "2026-03-12" → "marzo 2026" */
export function formatAlbumDate(date: string): string {
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
