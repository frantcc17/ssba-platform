/**
 * Fotos de comunidad para la Home (hackathons, Demo Day, University Tour...).
 *
 * Cómo añadir una foto:
 *   1. Guárdala en public/images/comunidad/ (JPG, ~1600 px de ancho, < 400 KB).
 *   2. Añade aquí una entrada. `src` empieza por /images/comunidad/.
 *   3. Solo fotos con permiso de las personas que salen (RGPD: derecho a la
 *      propia imagen); si alguien pide quitarla, se borra de aquí y del disco.
 *
 * Mientras la lista esté vacía, la galería no se muestra.
 */
export type GalleryPhoto = {
  src: string;
  /** Descripción para lectores de pantalla: qué se ve en la foto. */
  alt: string;
  /** Texto corto sobre la foto: evento y lugar. */
  caption: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  // { src: "/images/comunidad/university-tour-uah.jpg",
  //   alt: "Estudiantes en la charla de SSBA en la Universidad de Alcalá",
  //   caption: "University Tour · UAH" },
];
