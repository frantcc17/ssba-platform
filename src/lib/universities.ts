/**
 * Universidades de España por provincia (públicas y privadas).
 * `province` coincide con `name` en `spain-geo.ts`.
 * `members` = hay estudiantes de SSBA en esa universidad.
 *
 * Solo hace falta poner `members: true` a medida que SSBA llega a cada campus.
 */
export type UniType = "publica" | "privada";

export type University = {
  name: string;
  short: string;
  province: string;
  type: UniType;
  members: boolean;
};

const u = (
  name: string,
  short: string,
  province: string,
  type: UniType,
  members = false,
): University => ({ name, short, province, type, members });

export const universities: University[] = [
  // Galicia
  u("Universidade da Coruña", "UDC", "A Coruña", "publica", true),
  u("Universidade de Santiago de Compostela", "USC", "A Coruña", "publica"),
  u("Universidade de Vigo", "UVigo", "Pontevedra", "publica"),

  // Asturias / Cantabria
  u("Universidad de Oviedo", "Uniovi", "Asturias", "publica"),
  u("Universidad de Cantabria", "UC", "Cantabria", "publica"),
  u("Universidad Europea del Atlántico", "UNEATLANTICO", "Cantabria", "privada"),

  // País Vasco / Navarra / La Rioja
  u("Universidad del País Vasco / EHU", "UPV/EHU", "Bizkaia/Vizcaya", "publica", true),
  u("Universidad de Deusto", "Deusto", "Bizkaia/Vizcaya", "privada", true),
  u("Universidad del País Vasco / EHU (Álava)", "EHU-Álava", "Araba/Álava", "publica"),
  u("Mondragon Unibertsitatea", "MU", "Gipuzkoa/Guipúzcoa", "privada"),
  u("Universidad Pública de Navarra", "UPNA", "Navarra", "publica"),
  u("Universidad de Navarra", "UNAV", "Navarra", "privada"),
  u("Universidad de La Rioja", "UR", "La Rioja", "publica"),
  u("Universidad Internacional de La Rioja", "UNIR", "La Rioja", "privada", true),

  // Aragón
  u("Universidad de Zaragoza", "Unizar", "Zaragoza", "publica"),
  u("Universidad San Jorge", "USJ", "Zaragoza", "privada"),

  // Cataluña
  u("Universitat de Barcelona", "UB", "Barcelona", "publica"),
  u("Universitat Autònoma de Barcelona", "UAB", "Barcelona", "publica"),
  u("Universitat Politècnica de Catalunya", "UPC", "Barcelona", "publica"),
  u("Universitat Pompeu Fabra", "UPF", "Barcelona", "publica"),
  u("Universitat Oberta de Catalunya", "UOC", "Barcelona", "publica"),
  u("Universitat Ramon Llull", "URL", "Barcelona", "privada"),
  u("Universitat Internacional de Catalunya", "UIC", "Barcelona", "privada"),
  u("Universitat Abat Oliba CEU", "UAO", "Barcelona", "privada"),
  u("Universitat de Vic – Central de Catalunya", "UVic-UCC", "Barcelona", "privada"),
  u("Universitat de Girona", "UdG", "Girona", "publica"),
  u("Universitat de Lleida", "UdL", "Lleida", "publica"),
  u("Universitat Rovira i Virgili", "URV", "Tarragona", "publica"),

  // Comunitat Valenciana
  u("Universitat de València", "UV", "València/Valencia", "publica", true),
  u("Universitat Politècnica de València", "UPV", "València/Valencia", "publica"),
  u("Universidad Católica de Valencia San Vicente Mártir", "UCV", "València/Valencia", "privada"),
  u("Universidad CEU Cardenal Herrera", "CEU-UCH", "València/Valencia", "privada"),
  u("Universidad Europea de Valencia", "UEV", "València/Valencia", "privada"),
  u("Universitat Jaume I", "UJI", "Castelló/Castellón", "publica"),
  u("Universidad de Alicante", "UA", "Alacant/Alicante", "publica"),
  u("Universidad Miguel Hernández de Elche", "UMH", "Alacant/Alicante", "publica"),

  // Región de Murcia
  u("Universidad de Murcia", "UMU", "Murcia", "publica", true),
  u("Universidad Politécnica de Cartagena", "UPCT", "Murcia", "publica"),
  u("Universidad Católica San Antonio de Murcia", "UCAM", "Murcia", "privada"),

  // Andalucía
  u("Universidad de Sevilla", "US", "Sevilla", "publica"),
  u("Universidad Pablo de Olavide", "UPO", "Sevilla", "publica"),
  u("Universidad de Málaga", "UMA", "Málaga", "publica", true),
  u("Universidad de Granada", "UGR", "Granada", "publica"),
  u("Universidad de Córdoba", "UCO", "Córdoba", "publica"),
  u("Universidad Loyola Andalucía", "Loyola", "Córdoba", "privada"),
  u("Universidad de Cádiz", "UCA", "Cádiz", "publica"),
  u("Universidad de Almería", "UAL", "Almería", "publica"),
  u("Universidad de Huelva", "UHU", "Huelva", "publica"),
  u("Universidad de Jaén", "UJA", "Jaén", "publica"),

  // Extremadura
  u("Universidad de Extremadura", "UEx", "Badajoz", "publica"),

  // Castilla-La Mancha
  u("Universidad de Castilla-La Mancha", "UCLM", "Ciudad Real", "publica"),

  // Castilla y León
  u("Universidad de Salamanca", "USAL", "Salamanca", "publica"),
  u("Universidad Pontificia de Salamanca", "UPSA", "Salamanca", "privada"),
  u("Universidad de Valladolid", "UVa", "Valladolid", "publica"),
  u("Universidad Europea Miguel de Cervantes", "UEMC", "Valladolid", "privada"),
  u("Universidad de León", "ULE", "León", "publica"),
  u("Universidad de Burgos", "UBU", "Burgos", "publica"),
  u("Universidad Isabel I", "UI1", "Burgos", "privada"),
  u("Universidad Católica de Ávila", "UCAV", "Ávila", "privada"),

  // Comunidad de Madrid
  u("Universidad Complutense de Madrid", "UCM", "Madrid", "publica", true),
  u("Universidad Autónoma de Madrid", "UAM", "Madrid", "publica", true),
  u("Universidad Carlos III de Madrid", "UC3M", "Madrid", "publica", true),
  u("Universidad de Alcalá", "UAH", "Madrid", "publica", true),
  u("Universidad Politécnica de Madrid", "UPM", "Madrid", "publica", true),
  u("Universidad Rey Juan Carlos", "URJC", "Madrid", "publica", true),
  u("UNED", "UNED", "Madrid", "publica"),
  u("Universidad Pontificia Comillas", "Comillas", "Madrid", "privada"),
  u("Universidad CEU San Pablo", "CEU", "Madrid", "privada", true),
  u("CUNEF Universidad", "CUNEF", "Madrid", "privada", true),
  u("Universidad Europea de Madrid", "UEM", "Madrid", "privada", true),
  u("Universidad Francisco de Vitoria", "UFV", "Madrid", "privada"),
  u("Universidad Antonio de Nebrija", "Nebrija", "Madrid", "privada"),
  u("Universidad Camilo José Cela", "UCJC", "Madrid", "privada"),
  u("Universidad Alfonso X el Sabio", "UAX", "Madrid", "privada"),
  u("Universidad a Distancia de Madrid", "UDIMA", "Madrid", "privada"),
  u("IE University", "IE", "Madrid", "privada"),
  u("Universidad Villanueva", "Villanueva", "Madrid", "privada"),
  u("ESIC University", "ESIC", "Madrid", "privada"),

  // Illes Balears
  u("Universitat de les Illes Balears", "UIB", "Illes Balears", "publica"),

  // Canarias
  u("Universidad de Las Palmas de Gran Canaria", "ULPGC", "Las Palmas", "publica"),
  u("Universidad Fernando Pessoa-Canarias", "UFP", "Las Palmas", "privada"),
  u("Universidad del Atlántico Medio", "UNAM", "Las Palmas", "privada"),
  u("Universidad de La Laguna", "ULL", "Santa Cruz De Tenerife", "publica"),
  u("Universidad Europea de Canarias", "UEC", "Santa Cruz De Tenerife", "privada"),
];

export function universitiesByProvince(province: string): University[] {
  return universities.filter((x) => x.province === province);
}

/** Normaliza un texto para comparar: sin tildes, minúsculas, solo [a-z0-9-]. */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Universidad de la lista oficial que corresponde a un texto libre ("uah", "UCM", "complutense"...). */
export function findUniversity(text: string | null | undefined): University | undefined {
  const v = normalize(text ?? "");
  if (!v) return undefined;
  return universities.find((x) => normalize(x.name) === v || normalize(x.short) === v);
}

/**
 * Forma única de guardar y mostrar una universidad: el nombre oficial si el
 * texto corresponde a una de la lista ("uah" → "Universidad de Alcalá"), o el
 * texto tal cual (recortado) si es otra. Null si está vacío.
 */
export function canonicalUniversity(text: string | null | undefined): string | null {
  const v = (text ?? "").trim().slice(0, 120);
  if (!v) return null;
  return findUniversity(v)?.name ?? v;
}

/** Slug de la página /chapters/[slug] de una universidad (p. ej. "UPV/EHU" → "upv-ehu"). */
export const universitySlug = (uni: University) => normalize(uni.short);

export function getUniversityBySlug(slug: string): University | undefined {
  return universities.find((x) => universitySlug(x) === slug);
}

export const totalUniversities = universities.length;
export const universitiesWithMembers = universities.filter((x) => x.members).length;
