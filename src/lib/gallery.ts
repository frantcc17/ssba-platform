/**
 * Galería de SSBA: fotos de los eventos que organizamos y a los que asistimos.
 * Se muestra en /about/gallery (por álbumes) y una selección en la Home.
 *
 * ── Cómo subir fotos (no hace falta tocar código) ──────────────────────────
 *   1. Copia las fotos en public/images/galeria/<slug>/ — el slug de cada
 *      evento está en la lista de abajo (p. ej. merge-madrid-2026).
 *      JPG o WebP, idealmente ~1600 px de ancho y < 500 KB cada una.
 *   2. Se ordenan por nombre (01.jpg, 02.jpg…): la primera es la portada.
 *   3. Haz commit y push. Al compilar, la web detecta las fotos sola
 *      (scripts/gallery-manifest.mjs) y el álbum aparece.
 *   Un álbum sin fotos no se muestra.
 *
 * ── Cómo añadir otra actividad ─────────────────────────────────────────────
 *   Añade una entrada a `albums` (copia una parecida) y crea su carpeta.
 *
 * Solo fotos con permiso de las personas que salen (RGPD: derecho a la propia
 * imagen); si alguien pide quitarla, se borra la foto de su carpeta.
 */
import photoManifest from "./gallery-photos.json";

export type GalleryKind = "organizado" | "asistido";

/** Organizador, empresa o ponente que aparece en la ficha del evento. */
export type GalleryParty = {
  name: string;
  /** Web o perfil (LinkedIn, X…). Sin él, se muestra solo el nombre. */
  url?: string;
  /** Papel en el evento: "Ponente", "Patrocinador", "Universidad"… */
  role?: string;
};

export type GalleryImage = {
  /** Ruta desde public/, p. ej. /images/galeria/merge-madrid-2026/01.jpg */
  src: string;
  /** Descripción para lectores de pantalla. */
  alt: string;
};

export type GalleryAlbumData = {
  /** Nombre de la carpeta en public/images/galeria/. */
  slug: string;
  title: string;
  /** "organizado" = actividad de SSBA; "asistido" = fuimos como delegación. */
  kind: GalleryKind;
  /** Primer día ("YYYY-MM-DD") o solo el mes ("YYYY-MM") si no se sabe el día. */
  date: string;
  /** Último día, si dura más de uno ("YYYY-MM-DD"). */
  endDate?: string;
  /** Ciudad y sede. */
  place: string;
  description: string;
  /** Web oficial del evento. */
  url?: string;
  organizers: GalleryParty[];
  /** Empresas, patrocinadores o ponentes que colaboraron. */
  collaborators: GalleryParty[];
  /** Texto alternativo de fotos concretas (por nombre de archivo). Opcional. */
  alts?: Record<string, string>;
};

export type GalleryAlbum = GalleryAlbumData & { photos: GalleryImage[] };

export const galleryKindLabel: Record<GalleryKind, string> = {
  organizado: "Organizado por SSBA",
  asistido: "Asistimos",
};

const SSBA: GalleryParty = { name: "SSBA", url: "/" };

const albums: GalleryAlbumData[] = [
  // ── Actividades organizadas por SSBA ───────────────────────────────────
  {
    slug: "charla-uc3m-2026",
    title: "Blockchain: la nueva arquitectura de la economía digital",
    kind: "organizado",
    date: "2026-11-26",
    place: "Getafe · Universidad Carlos III de Madrid",
    description:
      "Primera parada del University Tour 2026/27, en el Campus de Getafe de la UC3M: los fundamentos de blockchain y las ideas que están cambiando el sector, del dinero digital y las stablecoins a los depósitos tokenizados y las DAOs, con ponentes de Bit2Me, Afi y Santander.",
    url: "/chapters/uc3m",
    organizers: [SSBA],
    collaborators: [
      { name: "Javier Pastor", url: "https://bit2me.com", role: "Ponente · Bit2Me" },
      { name: "Alfonso González", url: "https://www.afi.es", role: "Ponente · Afi" },
      { name: "Juan Jiménez", url: "https://www.santander.com", role: "Ponente · Santander" },
      { name: "Universidad Carlos III de Madrid", url: "https://www.uc3m.es", role: "Universidad" },
    ],
    alts: {
      "01.jpg": "Foto de grupo de ponentes y asistentes en el aula de la UC3M, delante de la pizarra con el esquema del dinero digital",
      "02.jpg": "Los ponentes sentados ante la proyección sobre DAOs, organizaciones gobernadas por código",
      "03.jpg": "Un ponente explica en la pizarra los tipos de dinero digital: stablecoins y depósitos tokenizados",
      "04.jpg": "La pizarra al terminar la charla: funciones del dinero, dinero digital público y privado, stablecoins, depósitos tokenizados y CBDC mayorista",
      "05.jpg": "Cartel de la charla «Blockchain: la nueva arquitectura de la economía digital», jueves 26 de noviembre en el Campus de Getafe de la UC3M",
    },
  },
  {
    slug: "charla-uah-2026",
    title: "Bitvavo Talks en la Universidad de Alcalá",
    kind: "organizado",
    date: "2026-04-09",
    place: "Alcalá de Henares · Aula Magna de la FCEET, Universidad de Alcalá",
    description:
      "¿Puede influir la blockchain en el futuro del dinero y las finanzas? Charla para estudiantes sobre cómo cambian los mercados, los tokens y activos digitales (EMT, utility y security tokens), DeFi y tokenización, y el papel de los exchanges entre el dinero tradicional y los mercados on-chain. Hubo stand de Bitvavo, sorteo y un drink final para los asistentes.",
    url: "/chapters/uah",
    organizers: [
      SSBA,
      { name: "Delegación de Economía UAH", url: "https://www.instagram.com/deleg.ecouah", role: "Delegación de estudiantes" },
    ],
    collaborators: [
      { name: "Bitvavo", url: "https://bitvavo.com", role: "Patrocinador" },
      { name: "Santander", url: "https://www.santander.com", role: "Colaborador" },
      { name: "Solana", url: "https://solana.com", role: "Colaborador" },
    ],
    alts: {
      "01.jpg": "Foto de grupo de los asistentes en el aula de la Universidad de Alcalá, bajo la pantalla de Bitvavo Talks",
      "02.jpg": "Ponentes y organizadores ante la pantalla de Bitvavo Talks en la Universidad de Alcalá, 9 de abril de 2026",
      "03.jpg": "El stand de Bitvavo en la facultad, con su roll-up y el logo luminoso",
      "04.jpg": "Los asistentes en el drink posterior, a la puerta de un bar de Alcalá de Henares, con músicos de una tuna",
      "05.jpg": "Cartel de la charla «¿Puede influir la blockchain en el futuro del dinero y las finanzas?», jueves 9 de abril en el Aula Magna de la FCEET",
    },
  },

  // ── Eventos a los que fuimos como delegación ───────────────────────────
  {
    slug: "cryptodays-zcash-madrid-2026",
    title: "CryptoDays · What's Next for 2027?",
    kind: "asistido",
    date: "2026-12-03",
    place: "Madrid · Madrid Innovation Lab",
    description:
      "El último encuentro de 2026 de CryptoDays, patrocinado por Zcash: una tarde para mirar a 2027 con la comunidad cripto y de IA de Madrid, con la privacidad y las pruebas de conocimiento cero como hilo conductor.",
    url: "https://cryptodays.xyz",
    organizers: [{ name: "CryptoDays", url: "https://cryptodays.xyz" }],
    collaborators: [{ name: "Zcash", url: "https://z.cash", role: "Patrocinador" }],
    alts: {
      "01.jpg": "Foto de grupo de los asistentes a CryptoDays en el Madrid Innovation Lab",
      "02.jpg": "La sala de CryptoDays antes de empezar, con la pantalla de bienvenida «What's next for 2027?»",
    },
  },
  {
    slug: "alastria-tokenizacion-espana-luxemburgo-2026",
    title: "Tokenizar valores en Europa: ¿España o Luxemburgo?",
    kind: "asistido",
    date: "2026-12-02",
    place: "Madrid · Aticco Castellana",
    description:
      "Sesión de Alastria con el despacho Legal Node sobre qué valores se pueden tokenizar en España y en Luxemburgo y cómo, comparando los dos marcos legales; entre otros vehículos, el RAIF luxemburgués con subfondos.",
    url: "https://alastria.io",
    organizers: [{ name: "Alastria", url: "https://alastria.io" }],
    collaborators: [{ name: "Legal Node", url: "https://www.legal-node.com", role: "Ponentes" }],
    alts: {
      "01.jpg": "Los ponentes de Legal Node presentan «Tokenizar valores en Europa: ¿España o Luxemburgo?» junto al roll-up de Alastria",
      "02.jpg": "Diapositiva sobre la estructura de un RAIF paraguas luxemburgués con tres subfondos",
      "03.jpg": "Las Cuatro Torres del Paseo de la Castellana al atardecer, camino de la sesión",
    },
  },
  {
    slug: "finect-investment-on-change-2026",
    title: "Finect Investment on Change 2026",
    kind: "asistido",
    date: "2026-11-25",
    place: "Madrid · Auditorio Cecabank",
    description:
      "Tercera edición del encuentro de Finect sobre activos digitales para profesionales de la inversión: el primer año de MiCA, la banca española, la tokenización de fondos y acciones, y las stablecoins, con la CNMV y el Banco de España en el escenario.",
    url: "https://www.finect.com",
    organizers: [{ name: "Finect", url: "https://www.finect.com" }],
    collaborators: [
      { name: "Cecabank", url: "https://www.cecabank.es", role: "Colaborador" },
      { name: "Martha Reyes", url: "https://www.fidelitydigitalassets.com", role: "Ponente · Fidelity Digital Assets" },
      { name: "Víctor Sáez", url: "https://www.kraken.com", role: "Ponente · Kraken" },
      { name: "Jorge Serna", url: "https://securitize.io", role: "Ponente · Securitize" },
      { name: "José Manuel Marqués", url: "https://www.bde.es", role: "Ponente · Banco de España" },
      { name: "Alfredo Muñoz", url: "https://www.ucm.es", role: "Ponente · UCM y Tritemius Capital" },
    ],
    alts: {
      "01.jpg": "Entrevista «Fidelity Digital Assets: análisis del mercado cripto» en el escenario de Finect Investment on Change",
      "02.jpg": "Mesa «Hacia un mercado de acciones tokenizadas 24/7» con Kraken y Securitize",
      "03.jpg": "Mesa «Stablecoins: la gran batalla por el dinero del futuro» con el Banco de España y la UCM",
    },
  },
  {
    slug: "luxembourg-blockchain-week-2026",
    title: "Luxembourg Blockchain Week 2026",
    kind: "asistido",
    date: "2026-12-08",
    endDate: "2026-12-11",
    place: "Luxemburgo",
    description:
      "La semana del blockchain institucional en Luxemburgo: tokenización de activos, fondos, infraestructura de mercados y marco regulatorio europeo, desde uno de los centros financieros de la UE.",
    url: "https://www.blockchainweek.lu",
    organizers: [],
    collaborators: [],
  },
  {
    slug: "merge-madrid-2026",
    title: "MERGE Madrid 2026",
    kind: "asistido",
    date: "2026-10-27",
    endDate: "2026-10-29",
    place: "Madrid · Bolsa de Madrid y Palacio de Cibeles",
    description:
      "El gran evento de adopción institucional en España: banca, gestoras, corporates y Web3 en la misma sala. La cumbre institucional abrió en la Bolsa de Madrid y el congreso siguió en el Palacio de Cibeles.",
    url: "https://www.mmerge.io",
    organizers: [{ name: "MERGE", url: "https://www.mmerge.io" }],
    collaborators: [],
    alts: {
      "01.jpg": "Tres miembros de la delegación SSBA bajo el banderín de MERGE Madrid en la galería del Palacio de Cibeles",
      "02.jpg": "La galería acristalada del Palacio de Cibeles llena de asistentes a MERGE Madrid",
      "03.jpg": "Entrevista para Negocios TV en el set de MERGE Madrid",
      "04.jpg": "Dos miembros de SSBA ante el panel de patrocinadores de MERGE Madrid",
      "05.jpg": "Asistentes conversando entre los stands de MERGE Madrid, bajo la cúpula de cristal",
      "06.jpg": "Parte de la delegación en una terraza de Madrid durante los días de MERGE",
    },
  },
  {
    slug: "el-encuentro-la-familia-2026",
    title: "El Encuentro 2026 · La Familia",
    kind: "asistido",
    date: "2026-10-26",
    place: "Madrid · Malasaña",
    description:
      "El evento insignia de La Familia, la comunidad de Solana en España: un día entero en Madrid con charlas, paneles y networking entre builders, founders y proyectos del ecosistema Solana hispanohablante.",
    url: "https://lafamilia.so/el-encuentro/",
    organizers: [{ name: "La Familia", url: "https://lafamilia.so" }],
    collaborators: [],
    alts: {
      "01.jpg": "Fotos del fotomatón de El Encuentro con miembros de SSBA, enmarcadas con el cartel del evento",
      "02.jpg": "El panel de firmas de El Encuentro, lleno de mensajes de la comunidad Solana, con la firma de SSBA",
      "03.jpg": "El patio ajardinado de la sede de El Encuentro al caer la noche",
    },
  },
  {
    slug: "mad-bitcoin-summit-2026",
    title: "Mad Bitcoin Summit 2026",
    kind: "asistido",
    date: "2026-05-11",
    endDate: "2026-05-12",
    place: "Madrid · Círculo de Bellas Artes",
    description:
      "El gran encuentro dedicado a Bitcoin en Madrid, con unos 80 ponentes y cerca de mil asistentes: macroeconomía y dinero, tesorerías corporativas en bitcoin, fondos cripto y adopción institucional.",
    url: "https://madbitcoinsummit.com",
    organizers: [{ name: "MadBitcoin", url: "https://madbitcoinsummit.com" }],
    collaborators: [
      { name: "Bitcoin Treasuries Media", role: "Coproductor" },
      { name: "+invity", url: "https://invity.io", role: "Patrocinador del Metrópolis Stage" },
      { name: "Juan Ramón Rallo", role: "Ponente" },
    ],
    alts: {
      "01.jpg": "Foto de grupo ante el photocall del Mad Bitcoin Summit",
      "02.jpg": "Juan Ramón Rallo en el escenario con su ponencia «Toda moneda fiat es deuda»",
      "03.jpg": "Mesa redonda sobre fondos de inversión en bitcoin, con gestores de A&G y Renta 4 y moderación de eToro",
      "04.jpg": "Ponencia en el Metrópolis Stage, patrocinado por +invity",
    },
  },
  {
    slug: "paris-blockchain-week-2026",
    title: "Paris Blockchain Week 2026",
    kind: "asistido",
    date: "2026-04-15",
    endDate: "2026-04-16",
    place: "París · Carrousel du Louvre",
    description:
      "La cumbre institucional de activos digitales de Europa: instituciones financieras, reguladores, fondos y builders en el Carrousel du Louvre.",
    url: "https://www.parisblockchainweek.com",
    organizers: [{ name: "Chain of Events", url: "https://parisblockchainweek.com/legal/chain-of-events" }],
    collaborators: [],
    alts: {
      "01.jpg": "La delegación SSBA ante el Arco del Triunfo de París",
      "02.jpg": "Selfie de la delegación con las acreditaciones de Paris Blockchain Week, frente a Notre-Dame",
      "03.jpg": "Mesa redonda en el escenario principal de Paris Blockchain Week",
      "04.jpg": "Panel «EU vs. US: the regulatory gap» en el escenario de Paris Blockchain Week",
      "05.jpg": "Noche en un pub de París con estudiantes de otras asociaciones de blockchain europeas",
    },
  },
  {
    slug: "luxembourg-blockchain-week-2025",
    title: "Luxembourg Blockchain Week 2025",
    kind: "asistido",
    date: "2025-11-24",
    endDate: "2025-11-28",
    place: "Luxemburgo",
    description:
      "Edición 2025 de la semana del blockchain en Luxemburgo, centrada en el uso regulado de blockchain: tokenización, fondos y compliance.",
    url: "https://www.blockchainweek.lu",
    organizers: [{ name: "The Dots" }, { name: "Digital Minds" }],
    collaborators: [],
  },
  {
    slug: "european-blockchain-convention-2025",
    title: "European Blockchain Convention 2025",
    kind: "asistido",
    date: "2025-10-16",
    endDate: "2025-10-17",
    place: "Barcelona · Fira Barcelona Montjuïc",
    description:
      "La 11.ª edición de una de las mayores conferencias de blockchain de Europa: infraestructura, DeFi, regulación y adopción empresarial.",
    url: "https://eblockchainconvention.com",
    organizers: [],
    collaborators: [],
  },
  {
    slug: "paris-blockchain-week-2025",
    title: "Paris Blockchain Week 2025",
    kind: "asistido",
    date: "2025-04-08",
    endDate: "2025-04-10",
    place: "París · Carrousel du Louvre",
    description:
      "Tres días de ponencias, paneles y talleres con más de 9.500 asistentes en el Carrousel du Louvre.",
    url: "https://www.parisblockchainweek.com",
    organizers: [{ name: "Chain of Events", url: "https://parisblockchainweek.com/legal/chain-of-events" }],
    collaborators: [],
  },
];

const manifest = photoManifest as Record<string, string[]>;

/** Álbumes con al menos una foto, del más reciente al más antiguo. */
export const galleryAlbums: GalleryAlbum[] = albums
  .map((a) => ({
    ...a,
    photos: (manifest[a.slug] ?? []).map((file, i) => ({
      src: `/images/galeria/${a.slug}/${file}`,
      alt: a.alts?.[file] ?? `${a.title}: foto ${i + 1}`,
    })),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

/** Selección para la Home: la portada de cada álbum con fotos, de los más recientes. */
export const galleryPhotos = galleryAlbums.filter((a) => a.photos.length > 0).map((a) => ({
  ...a.photos[0],
  caption: `${a.title} · ${a.place.split(" · ")[0]}`,
}));

/** Todos los slugs definidos (para crear las carpetas y comprobar datos). */
export const galleryAlbumSlugs = albums.map((a) => a.slug);

const MONTHS = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."];
const MONTHS_LONG = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/**
 * "2026-05" → "mayo 2026" · "2026-04-15" → "15 abr. 2026" ·
 * "2025-11-24" a "2025-11-28" → "24–28 nov. 2025".
 */
export function formatAlbumDate(date: string, endDate?: string): string {
  const [y, m, d] = date.split("-").map(Number);
  if (!d) return `${MONTHS_LONG[m - 1]} ${y}`;
  if (!endDate) return `${d} ${MONTHS[m - 1]} ${y}`;
  const [y2, m2, d2] = endDate.split("-").map(Number);
  if (y === y2 && m === m2) return `${d}–${d2} ${MONTHS[m - 1]} ${y}`;
  if (y === y2) return `${d} ${MONTHS[m - 1]} – ${d2} ${MONTHS[m2 - 1]} ${y}`;
  return `${d} ${MONTHS[m - 1]} ${y} – ${d2} ${MONTHS[m2 - 1]} ${y2}`;
}
