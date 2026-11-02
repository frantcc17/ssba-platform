/**
 * Eventos de SSBA. `recurringEvents` son las citas a las que la asociación
 * acude en delegación todos los años; edítalas aquí (fechas, enlaces, cómo
 * participamos) sin tocar la página.
 */

export const eventsNarrative = [
  "Los eventos son donde SSBA deja de ser una web. Cada año llevamos una delegación de estudiantes a las citas que marcan el calendario del blockchain en Europa —no como asistentes sueltos, sino como grupo: con acreditaciones, agenda de reuniones y, cuando se puede, con los ponentes y proyectos que trabajamos en la Academy.",
  "Ir en delegación cambia la experiencia. Quien acude solo a una conferencia se pierde entre miles de personas; una delegación SSBA comparte alojamiento, se reparte el programa, presenta a sus miembros a empresas y vuelve con contactos, ofertas de prácticas y, muchas veces, con la idea de su primer proyecto o TFG.",
  "Estas son las citas a las que acudimos de forma fija cada curso, todas ellas eventos partner de SSBA. Para miembros: plazas limitadas por delegación, ayudas de viaje según el chapter y prioridad para quienes participan en Labs o Research.",
];

export type RecurringEvent = {
  slug: string;
  name: string;
  tagline?: string;
  city: string;
  country: string;
  /** Época habitual; las fechas exactas cambian cada edición. */
  when: string;
  /**
   * Fechas de la próxima edición ("YYYY-MM-DD", ambas incluidas). Ponlas solo
   * cuando el organizador las confirme: con ellas el evento aparece en
   * "Próximos eventos" y se puede añadir al calendario.
   */
  nextEdition?: { start: string; end: string };
  /** Orden aproximado en el año (1 = primero). */
  order: number;
  /** Mes habitual (1-12) para el calendario por meses; sin él, es una cita de todo el curso. */
  month?: number;
  about: string;
  ssba: string;
  url: string;
  partner: boolean;
  tags: string[];
};

export const recurringEvents: RecurringEvent[] = [
  {
    slug: "mad-bitcoin-summit",
    name: "Mad Bitcoin Summit",
    city: "Madrid",
    country: "España",
    when: "Primavera (may.)",
    order: 1,
    month: 5,
    about:
      "El gran encuentro dedicado a Bitcoin en Madrid: decenas de ponentes y cerca de mil asistentes entre desarrolladores, inversores, empresas y la comunidad bitcoiner.",
    ssba:
      "Delegación centrada en Bitcoin: protocolo, Lightning, custodia y adopción. Encaja con el itinerario Bitcoin y con el módulo Wallets y custodia.",
    url: "https://madbitcoinsummit.com",
    partner: true,
    tags: ["Bitcoin", "Lightning", "Comunidad"],
  },
  {
    slug: "ibiza-tech-forum",
    name: "Ibiza Tech Forum",
    city: "Ibiza",
    country: "España",
    when: "Primavera (may.)",
    order: 2,
    month: 5,
    about:
      "Foro de innovación que reúne en Ibiza a startups, inversores y líderes tecnológicos durante varios días, con charlas, rondas con inversores y networking.",
    ssba:
      "Delegación orientada a emprendimiento: para quien está montando un proyecto en Labs o quiere conocer inversores y el ecosistema startup español.",
    url: "https://ibizatechforum.com",
    partner: true,
    tags: ["Startups", "Inversión", "Innovación"],
  },
  {
    // El slug se mantiene: los RSVPs guardados lo usan.
    slug: "paris-blockchain-week",
    name: "Signal Week",
    tagline: "Antes Paris Blockchain Week",
    city: "París",
    country: "Francia",
    when: "Verano (jul.)",
    nextEdition: { start: "2027-07-06", end: "2027-07-07" },
    order: 3,
    month: 7,
    about:
      "La antigua Paris Blockchain Week, ahora Signal Week: la cumbre institucional de activos digitales de Europa. Instituciones financieras, reguladores, fondos y builders en el Palais des Congrès de París.",
    ssba:
      "Enviamos delegación con foco en finanzas y regulación. Buen terreno para los itinerarios Legal y Finanzas institucionales y para hablar con fondos y empresas de tokenización.",
    url: "https://www.parisblockchainweek.com",
    partner: true,
    tags: ["Finanzas", "Regulación", "Instituciones"],
  },
  {
    slug: "european-blockchain-convention",
    name: "European Blockchain Convention",
    city: "Barcelona",
    country: "España",
    when: "Otoño (sept.)",
    nextEdition: { start: "2027-09-23", end: "2027-09-24" },
    order: 4,
    month: 9,
    about:
      "Una de las conferencias de blockchain más grandes de Europa, con miles de asistentes y un programa que va de infraestructura y DeFi a política y adopción empresarial.",
    ssba:
      "Delegación amplia, con voluntariado en el evento a cambio de acceso, sesiones de networking para chapters y demo de proyectos de Labs.",
    url: "https://eblockchainconvention.com",
    partner: true,
    tags: ["DeFi", "Infraestructura", "Adopción"],
  },
  {
    slug: "the-merge",
    name: "MERGE Madrid",
    tagline: "Where institutions meet crypto & web3",
    city: "Madrid",
    country: "España",
    when: "Otoño (oct.)",
    order: 5,
    month: 10,
    about:
      "El evento de referencia en España para la adopción institucional: banca, gestoras, corporates y Web3 en la misma sala, con un programa muy orientado a casos de uso reales.",
    ssba:
      "Es casa. Vamos con la delegación más grande, montamos punto de encuentro para los chapters y conectamos a los miembros con las empresas del ecosistema español.",
    url: "https://www.mmerge.io",
    partner: true,
    tags: ["Instituciones", "Ecosistema España", "Networking"],
  },
  {
    slug: "luxembourg-blockchain-week",
    name: "Luxembourg Blockchain Week",
    tagline: "At the heartbeat of the future of finance & money",
    city: "Luxemburgo",
    country: "Luxemburgo",
    when: "Final de año (dic.)",
    nextEdition: { start: "2026-12-08", end: "2026-12-11" },
    order: 6,
    month: 12,
    about:
      "Semana centrada en el uso institucional y regulado de blockchain —fondos, tokenización de activos, infraestructura de mercados y marco europeo— desde uno de los centros financieros de la UE.",
    ssba:
      "Delegación pequeña y muy enfocada: tokenización de activos del mundo real (RWA), fondos y compliance. Encaja con los itinerarios Finanzas institucionales, DeFi y Legal.",
    url: "https://www.blockchainweek.lu",
    partner: true,
    tags: ["Tokenización", "Fondos", "Compliance"],
  },
  {
    slug: "cryptodays",
    name: "CryptoDays",
    tagline: "Meetups Web3 en Madrid y Barcelona",
    city: "Madrid y Barcelona",
    country: "España",
    when: "Todo el curso (mensual)",
    order: 7,
    about:
      "Meetups y talleres organizados por CryptoDays con comunidades como La Familia: charlas técnicas, IA y blockchain, y networking con builders y empresas del sector.",
    ssba:
      "Los chapters de Madrid y Barcelona acuden como grupo. Es la forma más fácil de empezar a moverse por el ecosistema antes de una gran conferencia.",
    url: "https://cryptodays.xyz",
    partner: true,
    tags: ["Meetups", "Comunidad", "IA y blockchain"],
  },
];

export type SsbaEventKind = "meetup" | "taller" | "ama" | "online";

export const eventKindLabel: Record<SsbaEventKind | "delegacion", string> = {
  meetup: "Meetup",
  taller: "Taller",
  ama: "AMA",
  online: "Online",
  delegacion: "Delegación",
};

export type SsbaEvent = {
  /** Único y estable: los RSVPs se guardan con él. */
  slug: string;
  title: string;
  kind: SsbaEventKind;
  /** Fecha y hora con zona horaria, p. ej. "2026-11-12T19:00:00+01:00". */
  start: string;
  end: string;
  /** Lugar ("Aula 2.1, Facultad de Económicas · Alcalá") u "Online". */
  location: string;
  /** Siglas de la universidad (como en universities.ts) si es de un chapter. */
  chapter?: string;
  description: string;
  /** Inscripción externa o enlace a la sala online. */
  url?: string;
};

/**
 * Eventos propios de SSBA: meetups, talleres de chapter, AMAs y quedadas
 * online. Los mantiene el equipo a mano. Al añadir uno aparece solo en
 * "Próximos eventos" (panel), se puede añadir al calendario y desaparece
 * cuando pasa su fecha de fin.
 *
 * Ejemplo de entrada:
 * {
 *   slug: "meetup-uah-nov-2026",
 *   title: "Meetup de bienvenida · Chapter UAH",
 *   kind: "meetup",
 *   start: "2026-11-12T19:00:00+01:00",
 *   end: "2026-11-12T21:00:00+01:00",
 *   location: "Facultad de Económicas · Alcalá de Henares",
 *   chapter: "UAH",
 *   description: "Presentación del chapter, pizza y networking.",
 * }
 */
export const ssbaEvents: SsbaEvent[] = [];
