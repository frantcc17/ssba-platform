/**
 * Currículo de SSBA Academy.
 * Toda la estructura educativa vive aquí para editarla sin tocar componentes.
 *
 * El contenido de "Blockchain Fundamentals" y de los itinerarios se ha redactado
 * a partir de fuentes primarias (whitepapers, papers académicos, documentación
 * oficial, textos fundacionales del movimiento cypherpunk) y de material
 * formativo de referencia del sector: Cyfrin Updraft, Chainlink Education Hub y
 * Alchemy, además de informes y datos actualizados a 2026. Cada módulo/itinerario
 * incluye:
 *  - `perspectives`: el mismo tema visto desde 5 disciplinas (económica, legal,
 *    ingeniería, cypherpunk, banca y finanzas), cada una con su propia cita en
 *    `bibliography`.
 *  - `videoUrl`: hueco para una clase propia de SSBA (null mientras no exista).
 *  - `videos`: vídeos de apoyo de empresas e instituciones del sector (Chainlink,
 *    Bit2Me, CNMV, Telefónica, Cyfrin...), en español siempre que existe.
 */

import { moduleSubtopics, trackSubtopics } from "./academy-subtopics";
import { moduleInfo, trackInfo } from "./academy-public";
import { caseStudies } from "./academy-content/case-studies";
import { lessonDidactics } from "./academy-content/didactics";
import { withExtraLessons } from "./academy-content/extra-lessons";
import { newModules } from "./academy-content/modules";
import { stageDidactics } from "./academy-content/track-didactics";
import { extraStages } from "./academy-content/track-extra-stages";
import { newTracks } from "./academy-content/tracks";
import { deepSubtopics } from "./academy-content/deep";

/** Sustituye los subtemas de una lección o etapa por su versión desarrollada, si existe. */
const withDeep = <T extends { title: string; subtopics?: Subtopic[] }>(slug: string, units: T[]): T[] =>
  units.map((u) => ({ ...u, subtopics: deepSubtopics[slug]?.[u.title] ?? u.subtopics }));

export type ModuleConcept = { term: string; definition: string };

export type ModuleQuote = { text: string; author: string; source: string };

/** Nivel de confianza de una fuente (ver política de fuentes). */
export type SourceTier = "primaria" | "normativa" | "académica" | "industria";

export type BibliographyEntry = {
  title: string;
  author: string;
  year: number | string;
  publisher: string;
  url: string;
  tier?: SourceTier;
  /** Lectura obligatoria del módulo (el resto es ampliación). */
  required?: boolean;
  /** Por qué leerla, en una línea. */
  note?: string;
};

export type Level = "Intro" | "Intermedio" | "Avanzado";

/**
 * Un mismo tema visto desde una disciplina distinta. Todo módulo/itinerario
 * trae las cinco: quien viene de Económicas, Derecho, Ingeniería, Banca o
 * simplemente por la cultura cypherpunk del sector encuentra su ángulo.
 */
export type PerspectiveLens =
  | "Económica"
  | "Legal"
  | "Ingeniería"
  | "Cypherpunk"
  | "Banca y finanzas";

export type Perspective = { lens: PerspectiveLens; text: string };

/**
 * Subtema de una lección o etapa. Se despliega dentro de ella y puede
 * ramificarse en `branches` (mismo formato, anidable) para especializarse.
 */
export type Subtopic = { title: string; content: string[]; branches?: Subtopic[] };

/**
 * Un tema del temario desarrollado a fondo, con la plantilla didáctica:
 * pregunta guía → explicación (`content`) → práctica en la cadena → errores
 * frecuentes. Los subtemas permiten profundizar.
 */
export type LessonSection = {
  title: string;
  /** Una línea para la ficha pública. */
  summary?: string;
  /** Problema real que la lección resuelve. */
  question?: string;
  content: string[];
  /** Ejemplo resuelto paso a paso. */
  example?: { title: string; steps: string[] };
  /** Práctica de 10-15 minutos con herramientas reales. */
  practice?: string[];
  /** Confusiones típicas, cada una con su aclaración. */
  mistakes?: string[];
  subtopics?: Subtopic[];
};

/** Caso real analizado desde las cinco perspectivas. */
export type CaseStudy = { title: string; content: string[] };

/** Proyecto final de un itinerario, evaluado con rúbrica. */
export type TrackProject = {
  brief: string;
  deliverable: string;
  rubric: { criterion: string; excellent: string }[];
};

/** Datos de la ficha pública comunes a módulos e itinerarios. */
type PublicInfo = {
  level: Level;
  description: string;
  audience: string;
  prerequisites: string;
  /** Mes y año de la última revisión. */
  reviewed: string;
};

/** Vídeo de apoyo (YouTube, enlace normal) publicado por una empresa o institución reconocida. */
export type SupportVideo = {
  url: string;
  /** Quién lo publica (canal oficial): se muestra bajo el vídeo. */
  source: string;
  lang: "es" | "en";
};

export type Module = PublicInfo & {
  slug: string;
  number: number;
  title: string;
  summary: string;
  duration: string;
  points: number;
  /** Nota de procedencia del contenido, se muestra bajo el título. */
  sources: string;
  /** Desarrollo del tema, 2-4 párrafos redactados. */
  overview: string[];
  /** El mismo tema desde 5 disciplinas: económica, legal, ingeniería, cypherpunk, banca y finanzas. */
  perspectives: Perspective[];
  /** Conceptos clave con su definición. */
  concepts: ModuleConcept[];
  /** Cita de un autor o fuente primaria (opcional). */
  quote?: ModuleQuote;
  /** El temario desarrollado: cada lección es su propia clase, no solo un título. */
  lessons: LessonSection[];
  outcomes: string[];
  /** URL de vídeo (YouTube/Vimeo embed) o null mientras no exista. */
  videoUrl: string | null;
  /** Vídeos de apoyo de empresas/instituciones del sector, en español cuando existe. */
  videos: SupportVideo[];
  bibliography: BibliographyEntry[];
  caseStudy?: CaseStudy;
};

/** Etapa de un itinerario: `detail` es el resumen corto, `content` la clase desarrollada. */
export type TrackStage = Omit<LessonSection, "summary"> & { detail: string; project?: TrackProject };

export type Track = PublicInfo & {
  slug: string;
  title: string;
  tagline: string;
  /** Horas estimadas. */
  hours: number;
  /** Nota de procedencia del contenido. */
  sources: string;
  /** Desarrollo del itinerario, 3-4 párrafos. */
  overview: string[];
  /** El mismo tema desde 5 disciplinas: económica, legal, ingeniería, cypherpunk, banca y finanzas. */
  perspectives: Perspective[];
  concepts: ModuleConcept[];
  quote?: ModuleQuote;
  stages: TrackStage[];
  /** Al terminar el itinerario sabrás. */
  outcomes: string[];
  videoUrl: string | null;
  /** Vídeos de apoyo de empresas/instituciones del sector, en español cuando existe. */
  videos: SupportVideo[];
  bibliography: BibliographyEntry[];
};

export type Certification = {
  slug: string;
  title: string;
  requirement: string;
  points: number;
  partner?: string;
  /** Se registra en blockchain con Smart Degrees (el resto, más adelante). */
  onChain?: boolean;
};

/** Lo que se escribe en el currículo base; la ficha pública vive en academy-public.ts. */
type BaseModule = Omit<Module, keyof PublicInfo>;
type BaseTrack = Omit<Track, keyof PublicInfo | "hours">;

const baseModules: BaseModule[] = [
  {
    slug: "money-bitcoin",
    number: 1,
    title: "Dinero y Bitcoin",
    summary:
      "Qué es el dinero, qué problema resolvió Bitcoin y por qué importa la escasez digital.",
    duration: "3 h",
    points: 10,    sources:
      "A partir del whitepaper de Nakamoto (2008), «Mastering Bitcoin» de Antonopoulos, «The Bitcoin Standard» de Ammous, el curso Blockchain Basics de Cyfrin Updraft y material de Alchemy.",
    overview: [
      "El dinero cumple tres funciones: medio de intercambio, unidad de cuenta y depósito de valor. A lo largo de la historia esas funciones las han desempeñado bienes muy distintos —sal, conchas, oro, papel convertible y, hoy, anotaciones digitales en los sistemas de la banca comercial y los bancos centrales—. Cada salto ha buscado más portabilidad y divisibilidad a cambio, casi siempre, de más confianza depositada en un tercero.",
      "El dinero digital planteaba un problema técnico sin resolver: el doble gasto. Un archivo se puede copiar; si el «dinero» es un archivo, nada impide gastarlo dos veces. La solución tradicional es un intermediario (un banco, una pasarela) que lleva el registro y garantiza que cada saldo se gasta una sola vez. Eso reintroduce un punto central de control y de fallo.",
      "En 2008 Satoshi Nakamoto publicó «Bitcoin: A Peer-to-Peer Electronic Cash System». Su aportación fue combinar piezas ya conocidas —firmas digitales, funciones hash, un registro encadenado con marcas de tiempo y una prueba de trabajo— para que una red abierta de nodos, sin un coordinador de confianza, acuerde un único historial de transacciones. Con ello aparece por primera vez la escasez digital verificable: como máximo habrá 21 millones de bitcoins, y cualquiera puede comprobar la emisión y su propia propiedad con matemáticas, no con permisos.",
      "La propiedad en Bitcoin se demuestra con criptografía de clave pública: una clave privada firma la transacción que mueve unos fondos y la red verifica la firma contra la dirección de origen. «Ser tu propio banco» es literal —y también lo es la responsabilidad: quien pierde la clave, pierde los fondos, sin servicio de atención al cliente que los recupere.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Bitcoin es, ante todo, un experimento de política monetaria: una oferta fija de 21 millones de unidades, conocida y verificable por cualquiera, frente a divisas cuya masa monetaria decide un banco central. La escuela austriaca ve en eso una virtud —dinero cuya emisión no puede alterarse por decisión política— y de ahí nace la tesis del «oro digital»: un activo escaso, portable y divisible como reserva de valor a largo plazo. El halving cada ~4 años reduce la emisión de forma predecible, lo que alimenta modelos como el stock-to-flow (relación entre lo acumulado y lo que se emite cada año), aunque su capacidad predictiva es objeto de debate serio entre economistas. La contrapartida es la volatilidad: un activo sin ancla a flujos de caja ni a un banco central que module la oferta se mueve por expectativas, y eso lo hace, de momento, un mal candidato a unidad de cuenta cotidiana aunque funcione como depósito de valor para una parte creciente de carteras institucionales.",
      },
      {
        lens: "Legal",
        text: "En la Unión Europea, MiCA no le da a Bitcoin un régimen propio: al no estar referenciado a ningún activo ni emitido por nadie, cae en la categoría residual de «otros criptoactivos», con obligaciones ligeras de white paper y ninguna obligada a un emisor porque, sencillamente, no lo hay. Eso simplifica su encaje legal pero también significa que nadie responde legalmente si algo falla en el protocolo. En España, comprar, vender o simplemente tener Bitcoin genera obligaciones fiscales concretas: la ganancia o pérdida patrimonial tributa en el IRPF, y los saldos en exchanges extranjeros por encima de 50.000 € se declaran en el modelo 721. Desde enero de 2026, con la Directiva DAC8, los exchanges que operan en la UE informan además de las operaciones de sus clientes a la administración tributaria. Los exchanges que operan con Bitcoin, por su parte, son sujetos obligados bajo la normativa antiblanqueo (KYC, reporte de operaciones sospechosas), aunque la propia red Bitcoin, al no tener un operador central, queda fuera del perímetro regulatorio directo —la regulación actúa en los puntos de entrada y salida (on/off ramps), no en el protocolo.",
      },
      {
        lens: "Ingeniería",
        text: "El diseño técnico de Bitcoin prioriza la verificabilidad y la simplicidad sobre la expresividad: usa un modelo de UTXOs (outputs de transacción no gastados) en vez de cuentas con saldo, lo que facilita el procesamiento en paralelo y hace trivial comprobar que no hay doble gasto sin necesitar el historial completo de una «cuenta». Su lenguaje de script es deliberadamente limitado —no es Turing-completo— para que cualquier nodo pueda predecir con certeza que un script terminará y cuánto costará verificarlo, sacrificando flexibilidad (no hay contratos inteligentes complejos) a cambio de una superficie de ataque mucho menor. La dificultad de minado se reajusta cada 2016 bloques (~2 semanas) para mantener un ritmo de ~10 minutos por bloque pase lo que pase con la potencia de cómputo total de la red. Para superar el límite de ~7 transacciones por segundo de la capa base, Lightning Network añade una capa 2 de canales de pago fuera de cadena para micropagos casi instantáneos, liquidados en Bitcoin solo al abrir o cerrar el canal.",
      },
      {
        lens: "Cypherpunk",
        text: "Bitcoin no nace en un vacío técnico: es la culminación de dos décadas de la lista de correo cypherpunk, un grupo que desde finales de los 80 defendía que la privacidad y la libertad económica en la era digital solo se garantizan con criptografía, no con leyes. Timothy May imaginó en 1988 un «criptoanarquismo» donde la criptografía haría irrelevantes ciertas formas de control estatal; Eric Hughes escribió en 1993 que «la privacidad es necesaria para una sociedad abierta en la era electrónica» y que los cypherpunks «escriben código» en vez de esperar permiso. Antes de Bitcoin hubo intentos que no cuajaron del todo: el dinero electrónico centralizado de David Chaum (DigiCash, con anonimato pero con un emisor de confianza), b-money de Wei Dai y bit gold de Nick Szabo (ambos sin implementación real), y hashcash de Adam Back, cuya prueba de trabajo Bitcoin reutiliza directamente. Satoshi Nakamoto —seudónimo, identidad nunca confirmada— combinó estas piezas y, en el primer bloque, incrustó el titular de un periódico sobre el rescate bancario de 2009: una firma temporal y también una declaración de intenciones.",
      },
      {
        lens: "Banca y finanzas",
        text: "La banca ha pasado de ignorar Bitcoin a construir productos sobre él. La aprobación en enero de 2024 de ETFs de Bitcoin al contado en EE. UU. (BlackRock, Fidelity y otros) abrió el acceso institucional sin custodiar la clave privada directamente, y las normas contables FASB de 2023 permiten a las empresas valorar sus tenencias de Bitcoin a valor razonable en balance en vez de solo reconocer pérdidas por deterioro. MicroStrategy popularizó la estrategia de tesorería corporativa en Bitcoin, financiada en parte con deuda convertible, un modelo que otras compañías han imitado con distinta fortuna. Bancos centrales y organismos como el BIS mantienen una postura escéptica: lo consideran un activo especulativo más que «dinero sano», señalan su huella energética y advierten sobre riesgos para la estabilidad financiera si la exposición institucional creciera sin marcos de capital adecuados —una tensión que MiCA y las normas de capital de Basilea para exposiciones cripto de la banca (aplicadas en la UE desde 2025) intentan acotar.",
      },
    ],
    concepts: [
      {
        term: "Doble gasto",
        definition:
          "Gastar la misma unidad de dinero digital más de una vez. Bitcoin lo evita ordenando las transacciones en un registro público único que todos los nodos validan.",
      },
      {
        term: "Prueba de trabajo (PoW)",
        definition:
          "Mecanismo por el que los mineros compiten resolviendo un problema computacional costoso para proponer el siguiente bloque; hace caro reescribir la historia.",
      },
      {
        term: "Halving",
        definition:
          "Reducción a la mitad de la recompensa por bloque cada 210.000 bloques (~4 años). El de 2024 dejó la emisión en 3,125 BTC por bloque.",
      },
      {
        term: "Clave privada / pública",
        definition:
          "La clave privada firma y da control sobre los fondos; de ella se deriva la clave pública y la dirección, que se comparten para recibir pagos.",
      },
      {
        term: "Escasez digital",
        definition:
          "Propiedad de un activo digital cuya oferta total es limitada y verificable por cualquiera sin confiar en un emisor.",
      },
    ],
    quote: {
      text: "A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution.",
      author: "Satoshi Nakamoto",
      source: "Bitcoin: A Peer-to-Peer Electronic Cash System (2008)",
    },
    lessons: [
      {
        title: "Breve historia del dinero",
        content: [
          "Antes de que existiera el dinero, el intercambio dependía del trueque, que exige lo que los economistas llaman «coincidencia de necesidades»: para que yo te cambie trigo por tus zapatos, tú tienes que querer trigo justo cuando yo quiero zapatos. Ese cuello de botella es el que resuelve cualquier bien que la sociedad acepte como intermediario universal, y a lo largo de la historia ese papel lo han cumplido cosas muy distintas —conchas cauri, sal, ganado, granos de cacao— antes de converger casi en todas partes hacia los metales preciosos. El dinero, para funcionar bien, tiene que cumplir tres funciones a la vez: servir de medio de intercambio (algo que todos acepten), de unidad de cuenta (una vara común para medir el valor de cualquier cosa) y de depósito de valor (que no se deteriore ni pierda valor con el tiempo).",
          "El oro y la plata dominaron durante siglos precisamente porque son escasos, duraderos, divisibles y fáciles de verificar. El siguiente salto fue el dinero representativo: billetes que eran, en esencia, un recibo por oro depositado en un banco, convertibles a la vista. Ese sistema culminó en el patrón oro internacional y, tras la Segunda Guerra Mundial, en el sistema de Bretton Woods (1944), donde el dólar estadounidense se fijaba al oro y el resto de divisas al dólar. Richard Nixon suspendió unilateralmente esa convertibilidad en 1971 —el «Nixon Shock»— y desde entonces las principales divisas del mundo son dinero fiduciario puro: no representan nada físico, valen porque el Estado las declara de curso legal y la gente confía en que seguirán aceptándose mañana.",
          "La era digital no cambió la naturaleza fiduciaria del dinero, solo su soporte: hoy la inmensa mayoría de los euros o dólares que existen no son billetes, sino anotaciones en las bases de datos de bancos comerciales y bancos centrales. Hubo intentos previos de llevar esa lógica a internet sin un banco de por medio —el DigiCash de David Chaum en los años 80 y 90, o e-gold, respaldado por oro físico— pero todos fracasaron o dependían, en el fondo, de una entidad central de confianza. Quedaba sin resolver un problema muy concreto que cualquier dinero puramente digital sin intermediario tenía que superar: el doble gasto, el tema de la siguiente lección.",
        ],
      },
      {
        title: "El problema del doble gasto",
        content: [
          "Un archivo informático se puede copiar con un coste marginal de cero: si el «dinero» fuera simplemente un archivo, nada impediría que alguien lo enviara a dos personas distintas a la vez, gastando lo mismo dos veces. Este es el problema del doble gasto, y es la razón de fondo por la que, antes de Bitcoin, ningún sistema de dinero digital había conseguido funcionar sin una autoridad central que llevara la cuenta de qué unidades ya se habían gastado.",
          "La solución tradicional —la que usa cualquier banco o pasarela de pago hoy— es nombrar un árbitro de confianza: el banco mantiene el libro de cuentas, decide en qué orden llegaron las órdenes de pago y rechaza cualquier intento de gastar un saldo que ya se gastó. Funciona bien, pero reintroduce exactamente lo que el dinero digital «puro» quería evitar: un punto único de control que puede fallar, ser hackeado, censurar una transacción concreta o, simplemente, cobrar una comisión por hacer de árbitro.",
          "La pregunta que perseguían los cypherpunks desde los años 80 (módulo de perspectivas, más abajo) era si un grupo de desconocidos, sin conocerse ni confiar entre sí, podía ponerse de acuerdo sobre un único historial de «quién gastó qué» sin que nadie estuviera al mando. La respuesta —un registro público, ordenado por un mecanismo de consenso costoso de falsificar, que cualquier participante puede verificar por sí mismo— es exactamente lo que Satoshi Nakamoto propuso en 2008 y lo que se desarrolla en detalle en el módulo 2 de esta Academy.",
        ],
      },
      {
        title: "El whitepaper de Bitcoin",
        content: [
          "El 31 de octubre de 2008, en plena crisis financiera global, alguien (o un grupo de personas) bajo el seudónimo Satoshi Nakamoto envió a una lista de correo de criptografía un documento de nueve páginas titulado «Bitcoin: A Peer-to-Peer Electronic Cash System». El 3 de enero de 2009 se minó el bloque génesis de la red, con el titular de ese mismo día del periódico The Times incrustado en sus datos —«Chancellor on brink of second bailout for banks»—, una prueba de que el bloque no pudo minarse antes de esa fecha y, a la vez, un comentario político difícil de ignorar sobre el rescate bancario que estaba ocurriendo en paralelo.",
          "El whitepaper es notablemente conciso y práctico: define las transacciones como una cadena de firmas digitales, describe un «servidor de sellado temporal» distribuido (la cadena de bloques) para ordenar las transacciones sin un árbitro central, explica la prueba de trabajo como mecanismo para decidir qué cadena es la válida cuando hay versiones en conflicto, detalla los incentivos económicos que llevan a los mineros a comportarse honestamente, y hasta calcula la probabilidad de que un atacante con menos de la mitad de la potencia de cómputo total pueda revertir transacciones ya confirmadas. No inventa ninguna pieza criptográfica nueva —las firmas digitales, las funciones hash y las pruebas de trabajo ya existían—; su aportación es la combinación de todas ellas en un sistema que funciona sin un punto central de confianza.",
          "Casi dos décadas después, en 2026, ese documento original sigue siendo, en lo esencial, la especificación que describe cómo funciona la red: el límite de 21 millones de bitcoins, el ajuste de dificultad, la estructura de bloques encadenados por hash, siguen siendo exactamente los que Nakamoto propuso. La identidad real de Satoshi nunca se ha confirmado —dejó de participar en el proyecto en 2010— y ese anonimato, lejos de ser un problema, se ha convertido en parte del diseño: ningún fundador con nombre y apellido puede ser presionado, procesado o convertido en un punto único de fallo para la red.",
        ],
      },
      {
        title: "Claves, wallets y propiedad",
        content: [
          "La propiedad en Bitcoin no depende de que nadie te reconozca como dueño: depende de las matemáticas. Una clave privada es, en esencia, un número aleatorio de 256 bits —prácticamente imposible de adivinar por fuerza bruta— del que se deriva matemáticamente (mediante la curva elíptica secp256k1) una clave pública, y de esta, mediante funciones hash, la dirección que compartes para recibir fondos. Firmar una transacción con tu clave privada demuestra, sin revelar la clave en sí, que tienes derecho a mover esos fondos; cualquier nodo de la red puede verificar la firma con la clave pública sin necesitar la privada.",
          "Una wallet no «contiene» bitcoins —los bitcoins existen como entradas en el libro contable de la red—; lo que contiene son las claves privadas que dan control sobre ellos. Las wallets se dividen en calientes (conectadas a internet, cómodas para uso frecuente, más expuestas) y frías (hardware wallets como Ledger o Trezor, o incluso papel, que firman transacciones sin exponer la clave a un dispositivo conectado); y en custodiales (un exchange guarda las claves por ti, cómodo pero implica confiar en ese tercero) frente a no custodiales (tú controlas las claves directamente). El estándar BIP-39 permite derivar todas las claves de una wallet a partir de una única frase semilla de 12 o 24 palabras, y el estándar BIP-32/44 organiza esas claves en una jerarquía (wallet «determinista jerárquica» o HD), de modo que basta con anotar la frase semilla para poder recuperar todas las direcciones derivadas de ella.",
          "«Ser tu propio banco» es una responsabilidad literal: si pierdes tu clave privada o tu frase semilla, no hay servicio de atención al cliente que te la recupere, y estimaciones del sector sitúan en varios millones el número de bitcoins que se consideran irrecuperables por pérdidas de clave a lo largo de los años. Las prácticas de seguridad estándar en 2026 incluyen guardar la frase semilla offline y en más de un lugar físico, usar hardware wallets para cantidades relevantes, y considerar configuraciones multisig (donde hacen falta varias claves independientes para autorizar un movimiento) para fondos de mayor importancia o para una organización, no solo para un individuo.",
        ],
      },
    ],
    outcomes: [
      "Explicar por qué Bitcoin resuelve el doble gasto sin intermediarios",
      "Describir cómo se demuestra la propiedad con claves criptográficas",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=dZW9cixBBz4", source: "Bit2Me Academy", lang: "es" },
      { url: "https://www.youtube.com/watch?v=PRmYfgNV7q0", source: "CaixaBank", lang: "es" },
    ],
    bibliography: [
      {
        title: "Bitcoin: A Peer-to-Peer Electronic Cash System",
        author: "Satoshi Nakamoto",
        year: 2008,
        publisher: "bitcoin.org",
        url: "https://bitcoin.org/bitcoin.pdf",
      },
      {
        title: "Mastering Bitcoin (3ª ed.)",
        author: "Andreas M. Antonopoulos, David A. Harding",
        year: 2023,
        publisher: "O'Reilly Media",
        url: "https://github.com/bitcoinbook/bitcoinbook",
      },
      {
        title: "The Bitcoin Standard",
        author: "Saifedean Ammous",
        year: 2018,
        publisher: "Wiley",
        url: "https://saifedean.com/tbs",
      },
      {
        title: "Blockchain Basics (curso gratuito)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/blockchain-basics",
      },
      {
        title: "What Is Bitcoin? A Beginner's Guide",
        author: "Alchemy",
        year: 2024,
        publisher: "Alchemy Overviews",
        url: "https://www.alchemy.com/overviews/what-is-bitcoin",
      },
      {
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: 1993,
        publisher: "activism.net",
        url: "https://www.activism.net/cypherpunk/manifesto.html",
      },
      {
        title: "The Crypto Anarchist Manifesto",
        author: "Timothy C. May",
        year: 1988,
        publisher: "MIT (mirror)",
        url: "https://groups.csail.mit.edu/mac/classes/6.805/articles/crypto/cypherpunks/may-crypto-manifesto.html",
      },
      {
        title: "Security without Identification: Transaction Systems to Make Big Brother Obsolete",
        author: "David Chaum",
        year: 1985,
        publisher: "Communications of the ACM 28(10)",
        url: "https://www.chaum.com/publications/Security_Wthout_Identification.html",
      },
    ],
  },
  {
    slug: "blockchain",
    number: 2,
    title: "Blockchain",
    summary:
      "La estructura de datos y los mecanismos de consenso que lo sostienen todo.",
    duration: "3 h",
    points: 10,    sources:
      "A partir del whitepaper de Nakamoto, el paper de Haber y Stornetta (1991), la documentación de ethereum.org sobre consenso, el Education Hub de Chainlink y el curso Blockchain Basics de Cyfrin Updraft.",
    overview: [
      "Una blockchain es una lista enlazada de bloques en la que cada bloque incluye el hash criptográfico del anterior. Como el hash depende de todo el contenido del bloque, cambiar una transacción antigua altera su hash y rompe el enlace de todos los bloques posteriores: la historia se vuelve detectablemente inconsistente. La idea de encadenar documentos con marcas de tiempo y hashes es anterior a Bitcoin —Haber y Stornetta la describieron en 1991—; Nakamoto la unió a una red pública sin permisos.",
      "Las transacciones se agrupan en un bloque y se resumen en un árbol de Merkle, cuya raíz va en la cabecera. Eso permite a un cliente ligero probar que una transacción está incluida sin descargar el bloque entero. Los nodos completos, en cambio, verifican todas las reglas: firmas válidas, que no haya doble gasto y que el bloque respete el protocolo.",
      "El consenso responde a «¿quién añade el siguiente bloque y cómo nos ponemos de acuerdo?». En Proof of Work (Bitcoin) los mineros gastan energía buscando un hash por debajo de un objetivo; la cadena válida es la que acumula más trabajo. En Proof of Stake (Ethereum desde 2022) los validadores bloquean capital como garantía y son penalizados (slashing) si actúan de forma maliciosa. PoS reduce el consumo energético en torno a un 99,9 % y habilita finalidad más rápida; PoW prioriza la simplicidad y una seguridad anclada en un coste físico.",
      "Ninguna cadena está exenta de compromisos. El «trilema» describe la tensión entre descentralización, seguridad y escalabilidad: subir el tamaño de bloque mejora el rendimiento pero encarece correr un nodo, lo que centraliza. Por eso el escalado se ha movido a otras capas (módulo 3) en lugar de a bloques más grandes.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Una blockchain es, en el fondo, una forma más barata de coordinarse con desconocidos. El economista Ronald Coase explicaba que las empresas existen para ahorrarse los costes de transacción de negociar contrato a contrato en el mercado abierto; una blockchain pública hace algo parecido pero sin empresa: sustituye la confianza en un intermediario por confianza en un protocolo verificable por cualquiera, reduciendo el coste de coordinarse con alguien a quien no conoces. Ese ahorro no es gratis: mantener el consenso tiene un coste real —electricidad en PoW, capital inmovilizado en PoS— que hay que comparar con lo que costaría la alternativa centralizada. Y hay un problema clásico de bien público: la red se beneficia de que haya muchos nodos independientes verificando, pero a cada nodo individual le compensa poco hacerlo si otros ya lo hacen, lo que explica por qué la descentralización real es más frágil de lo que aparenta en muchas redes.",
      },
      {
        lens: "Legal",
        text: "Que nadie controle una blockchain pública plantea preguntas que el derecho tradicional no estaba pensado para responder: ¿quién es responsable si un fallo en el protocolo causa un perjuicio? El hackeo de The DAO en 2016 obligó a la comunidad Ethereum a decidir entre «el código es la ley» y revertir transacciones mediante un hard fork, una tensión que sigue sin resolverse del todo. Algunas jurisdicciones han empezado a dar personalidad jurídica a estructuras descentralizadas —Wyoming reconoce las DAO LLC desde 2021— mientras que en la UE no existe (todavía) una figura equivalente. La inmutabilidad choca de frente con el RGPD: el «derecho al olvido» exige poder borrar datos personales, algo estructuralmente imposible en un registro que por diseño no se puede alterar, lo que obliga en la práctica a no escribir datos personales directamente on-chain y a guardarlos fuera, con solo una referencia (hash) en la cadena.",
      },
      {
        lens: "Ingeniería",
        text: "El problema que resuelve el consenso distribuido tiene nombre propio desde 1982: el Problema de los Generales Bizantinos, formulado por Lamport, Shostak y Pease para sistemas donde algunos componentes pueden fallar o mentir. Demostraron que con mensajes «orales» simples hace falta que más de dos tercios de los participantes sean honestos para llegar a un acuerdo fiable —de ahí que muchos protocolos BFT exijan tolerar hasta f fallos con 3f+1 nodos—. Bitcoin y Ethereum resuelven una versión de este problema sin que los participantes se conozcan entre sí ni exista una lista fija de «generales», algo que los algoritmos BFT clásicos (pensados para sistemas cerrados y con identidades conocidas) no contemplaban. El teorema CAP (Consistencia, Disponibilidad, tolerancia a Particiones) obliga a elegir: una blockchain pública sacrifica algo de disponibilidad inmediata (hay que esperar confirmaciones) para mantener consistencia sin coordinador central.",
      },
      {
        lens: "Cypherpunk",
        text: "La idea de encadenar documentos con hashes y marcas de tiempo para que nadie pueda falsificar el pasado es anterior a Bitcoin y a la propia lista de correo cypherpunk: Stuart Haber y W. Scott Stornetta la publicaron en 1991 buscando timestamping digital notarial, sin pensar en dinero. Lo que sí es puramente cypherpunk es el objetivo detrás de usarla así: minimizar la confianza requerida en cualquier tercero. Es el mismo espíritu que llevó a Phil Zimmermann a publicar PGP en 1991 para que cualquiera pudiera cifrar su correo sin depender de que un gobierno o una empresa se lo permitiera —regalar herramientas criptográficas al público, no pedir permiso, como recordaba el manifiesto de Hughes. Una blockchain pública es esa misma filosofía aplicada al registro de quién es dueño de qué: verificable por ti mismo, no porque alguien con autoridad lo certifique.",
      },
      {
        lens: "Banca y finanzas",
        text: "La banca lleva más de una década explorando blockchain no como dinero, sino como infraestructura de mercado: un libro contable compartido que evita que cada banco reconcilie por separado su propia copia de cada operación. El Project mBridge del BIS —con los bancos centrales de Hong Kong, Tailandia, China y EAU— probó en 2022 pagos transfronterizos multi-CBDC liquidados en segundos en vez de días, con hasta la mitad de coste; la propia iniciativa reconoce que el reto no es solo técnico sino de soberanía monetaria y estabilidad financiera de cada jurisdicción participante. En liquidación de valores, proyectos como Ion de DTCC en EE. UU. usan tecnología de libro distribuido para acelerar la liquidación de acciones (T+1). El patrón se repite: la banca adopta la estructura de datos compartida y verificable de blockchain mucho antes —y de forma más conservadora— que cualquier moneda pública construida sobre ella.",
      },
    ],
    concepts: [
      {
        term: "Función hash",
        definition:
          "Función que convierte cualquier dato en una huella de tamaño fijo, determinista y prácticamente imposible de invertir o de colisionar (SHA-256 en Bitcoin, Keccak-256 en Ethereum).",
      },
      {
        term: "Árbol de Merkle",
        definition:
          "Estructura que resume todas las transacciones de un bloque en una única raíz, permitiendo pruebas de inclusión eficientes.",
      },
      {
        term: "Nodo completo",
        definition:
          "Equipo que descarga y valida toda la cadena según las reglas del protocolo; no confía en terceros para saber el estado.",
      },
      {
        term: "Finalidad",
        definition:
          "Garantía de que un bloque ya no se revertirá. En PoW es probabilística (más confirmaciones = más seguridad); en el PoS de Ethereum es explícita cada dos épocas (~13 min).",
      },
      {
        term: "Fork",
        definition:
          "Bifurcación de la cadena. Los forks blandos son cambios de reglas compatibles hacia atrás; los duros no lo son y pueden crear dos redes.",
      },
    ],
    quote: {
      text: "We propose a solution to the double-spending problem using a peer-to-peer distributed timestamp server to generate computational proof of the chronological order of transactions.",
      author: "Satoshi Nakamoto",
      source: "Bitcoin: A Peer-to-Peer Electronic Cash System (2008)",
    },
    lessons: [
      {
        title: "Bloques, hashing y encadenamiento",
        content: [
          "Una función hash criptográfica toma una entrada de cualquier tamaño y produce una salida de tamaño fijo, de forma determinista (la misma entrada siempre da la misma salida), impredecible (un cambio mínimo en la entrada cambia por completo la salida, el «efecto avalancha») y prácticamente imposible de invertir. Bitcoin usa SHA-256; Ethereum, Keccak-256. Un bloque agrupa un conjunto de transacciones junto con una cabecera que incluye, entre otros datos, el hash del bloque anterior.",
          "Ahí está la clave del encadenamiento: como el hash de un bloque depende de todo su contenido —incluido el hash del bloque anterior—, cambiar una sola transacción de un bloque ya confirmado cambiaría su hash, lo que a su vez cambiaría el hash del siguiente bloque (que lo incluye), y así sucesivamente hasta el final de la cadena. Reescribir la historia exigiría rehacer todos los bloques posteriores al que se quiere alterar, y hacerlo más rápido que el resto de la red sigue añadiendo bloques nuevos legítimos —cuanto más antiguo es un bloque, más «confirmaciones» tiene por encima y más caro resulta revertirlo.",
          "Dentro de cada bloque, las transacciones no se listan sueltas: se resumen en un árbol de Merkle, una estructura en la que cada nodo es el hash combinado de sus dos hijos, hasta llegar a una única raíz que sí viaja en la cabecera del bloque. Esto permite a un cliente ligero (una wallet en el móvil, por ejemplo) comprobar que una transacción concreta está incluida en un bloque descargando solo un pequeño camino del árbol, sin necesitar el bloque completo —una optimización que hace viable usar Bitcoin desde un dispositivo con recursos limitados sin sacrificar la verificación criptográfica.",
        ],
      },
      {
        title: "Consenso: PoW vs PoS",
        content: [
          "El consenso responde a la pregunta de quién tiene derecho a proponer el siguiente bloque y cómo se pone de acuerdo el resto en aceptarlo. En Proof of Work (PoW), usado por Bitcoin, los mineros compiten resolviendo un problema computacional —encontrar un valor (nonce) tal que el hash del bloque quede por debajo de un objetivo de dificultad— que es costoso de resolver pero trivial de verificar una vez encontrado. La dificultad se reajusta cada 2016 bloques (~2 semanas) para mantener un ritmo medio de un bloque cada 10 minutos, sea cual sea la potencia total de cómputo conectada a la red en ese momento.",
          "En Proof of Stake (PoS), el mecanismo que usa Ethereum desde «The Merge» en septiembre de 2022, los validadores bloquean una cantidad de criptomoneda (32 ETH en el caso de un validador individual en Ethereum) como garantía, y el protocolo los selecciona para proponer y atestiguar bloques en proporción a lo que tienen bloqueado. Si un validador actúa de forma maliciosa o negligente —por ejemplo, firmando dos bloques en conflicto para la misma posición—, pierde parte o la totalidad de lo bloqueado, un castigo llamado slashing. El cambio a PoS redujo el consumo energético de Ethereum en más de un 99,9 % según estimaciones de la propia Ethereum Foundation, al eliminar la necesidad de hardware de minado compitiendo por resolver hashes.",
          "Ningún mecanismo es gratis: PoW ancla la seguridad a un coste físico real (electricidad y hardware) fuera del propio sistema financiero, lo que muchos consideran una garantía más «objetiva», pero a cambio de un consumo energético considerable y de una tendencia a la concentración en pools de minería grandes. PoS es mucho más eficiente energéticamente y permite una finalidad más rápida y explícita, pero ata la seguridad al valor del propio activo del protocolo —si el precio del token cae mucho, también lo hace el coste de atacar la red— y plantea preguntas nuevas sobre concentración de la propiedad del stake.",
        ],
      },
      {
        title: "Nodos y la red P2P",
        content: [
          "Una blockchain pública no tiene servidores centrales: la red la forman miles de nodos independientes conectados entre sí en una topología punto a punto (P2P), donde cada nodo se conecta directamente a un puñado de otros nodos y las transacciones y bloques se propagan de nodo en nodo (gossip protocol) hasta cubrir toda la red en segundos. Un nodo completo descarga y valida la cadena entera desde el bloque génesis, comprobando cada regla del protocolo por sí mismo: que las firmas sean válidas, que no haya doble gasto, que la prueba de trabajo o de participación sea correcta.",
          "Correr un nodo completo no da ninguna recompensa económica directa —a diferencia de minar o hacer staking— pero es lo que da su seguridad real a la red: cuantos más nodos independientes verifiquen las reglas por sí mismos, más difícil es que una mayoría de mineros o validadores pueda imponer un cambio de reglas que los usuarios no acepten, porque los nodos simplemente rechazarían los bloques que no cumplan las reglas que ellos mismos aplican. Es la diferencia entre «quién decide qué bloque se añade» (mineros/validadores) y «quién decide qué reglas son válidas» (el software que corre cada nodo, en última instancia bajo el control de quien lo instala).",
          "Existe un debate constante sobre cuántos nodos completos hacen falta y qué tan accesible debe ser correr uno: requisitos de hardware y de espacio en disco más altos facilitan procesar más transacciones por segundo, pero también encarecen participar como validador de las reglas, lo que puede concentrar esa función en menos manos —el mismo trilema de descentralización, seguridad y escalabilidad que aparece en todo el diseño de una blockchain pública.",
        ],
      },
      {
        title: "Forks y finalidad",
        content: [
          "Un fork ocurre cuando la cadena se bifurca en dos versiones posibles del historial. La mayoría son forks temporales y accidentales: dos mineros encuentran un bloque válido casi al mismo tiempo, la red se divide brevemente entre ambas versiones, y se resuelve solo cuando la cadena siguiente se construye sobre una de las dos, que pasa a ser la «más larga» (o, en términos más precisos, la que acumula más trabajo total) y la otra se descarta.",
          "Los forks deliberados, en cambio, son cambios de reglas del protocolo. Un soft fork endurece las reglas de forma compatible con versiones anteriores —los nodos que no actualizan el software siguen viendo bloques válidos, aunque no puedan usar la nueva funcionalidad—, mientras que un hard fork cambia las reglas de forma incompatible, de modo que los nodos no actualizados rechazan los bloques nuevos y la red se divide en dos cadenas independientes si una parte de la comunidad no adopta el cambio. El caso más conocido de hard fork por desacuerdo es la división entre Ethereum y Ethereum Classic tras el hackeo de The DAO en 2016.",
          "La finalidad es la garantía de que un bloque ya confirmado no se va a revertir. En Bitcoin (PoW) es probabilística: cada bloque adicional sobre el tuyo hace exponencialmente más caro revertirlo, y la práctica habitual es esperar 6 confirmaciones (~1 hora) para transacciones de valor alto. En el Ethereum actual (PoS), la finalidad es explícita: cada dos épocas (~13 minutos) el protocolo «finaliza» un bloque mediante un mecanismo de votación de validadores, y revertir un bloque finalizado exigiría que al menos un tercio de todo el ETH en staking acepte perder su garantía bloqueada —un coste económico enorme y cuantificable, a diferencia de la seguridad probabilística de PoW.",
        ],
      },
    ],
    outcomes: [
      "Explicar cómo un bloque queda ligado al anterior mediante hashing",
      "Comparar Proof of Work y Proof of Stake",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=_3PCE_lkoI4", source: "Bit2Me Academy", lang: "es" },
      { url: "https://www.youtube.com/watch?v=HYX8kPEoQic", source: "Bit2Me Academy", lang: "es" },
    ],
    bibliography: [
      {
        title: "How to Time-Stamp a Digital Document",
        author: "Stuart Haber, W. Scott Stornetta",
        year: 1991,
        publisher: "Journal of Cryptology (DOI 10.1007/BF00196791)",
        url: "https://link.springer.com/article/10.1007/BF00196791",
      },
      {
        title: "Consensus mechanisms",
        author: "Ethereum.org",
        year: 2025,
        publisher: "Ethereum Foundation",
        url: "https://ethereum.org/en/developers/docs/consensus-mechanisms/",
      },
      {
        title: "Proof of Work vs. Proof of Stake",
        author: "Chainlink Education Hub",
        year: 2024,
        publisher: "Chainlink Labs",
        url: "https://chain.link/education-hub/proof-of-work-vs-proof-of-stake",
      },
      {
        title: "Blockchain Basics (curso gratuito)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/blockchain-basics",
      },
      {
        title: "The Merge — impacto energético",
        author: "Ethereum Foundation",
        year: 2022,
        publisher: "Ethereum.org",
        url: "https://ethereum.org/en/roadmap/merge/",
      },
      {
        title: "The Byzantine Generals Problem",
        author: "Leslie Lamport, Robert Shostak, Marshall Pease",
        year: 1982,
        publisher: "ACM Transactions on Programming Languages and Systems 4(3)",
        url: "https://lamport.azurewebsites.net/pubs/byz.pdf",
      },
      {
        title: "Project mBridge: connecting economies through CBDC",
        author: "Bank for International Settlements",
        year: 2024,
        publisher: "BIS Innovation Hub",
        url: "https://www.bis.org/publ/othp59.htm",
      },
    ],
  },
  {
    slug: "ethereum",
    number: 3,
    title: "Ethereum",
    summary: "La world computer: cuentas, gas y la máquina virtual de Ethereum.",
    duration: "3 h",
    points: 10,    sources:
      "A partir del whitepaper de Buterin (2014), el Yellow Paper de Gavin Wood, la documentación de ethereum.org, EIP-1559, datos de L2BEAT (2026) y material de Cyfrin Updraft y Alchemy.",
    overview: [
      "Bitcoin es, sobre todo, un sistema de pagos. Ethereum, propuesto por Vitalik Buterin en 2014, generaliza la idea: una máquina de estados replicada y con un lenguaje de programación completo (Turing-complete). En lugar de solo mover saldos, la red ejecuta programas —contratos inteligentes— cuyo resultado todos los nodos reproducen y acuerdan. De ahí la metáfora de la «world computer».",
      "Hay dos tipos de cuenta: las externas (EOA), controladas por una clave privada, y las de contrato, controladas por su código. Toda acción arranca en una transacción firmada por una EOA. El estado global (saldos, almacenamiento de cada contrato, código) se actualiza de forma determinista según las reglas de la Ethereum Virtual Machine (EVM).",
      "Ejecutar cómputo en miles de nodos no puede ser gratis: cada operación cuesta gas, y el usuario paga gas × precio del gas. Desde EIP-1559 (2021) la comisión se divide en una base fee que se quema —lo que liga el uso de la red a la reducción de la oferta de ether— y una priority fee o propina para el validador. El gas también protege frente a bucles infinitos: si la transacción se queda sin gas, revierte.",
      "Ethereum L1 prioriza seguridad y descentralización sobre rendimiento. El escalado se ha externalizado a redes de capa 2 (rollups) que ejecutan las transacciones fuera de la cadena y publican en L1 los datos y una prueba (de validez, en los zk-rollups; de fraude, en los optimistic). A 2026, según L2BEAT, la mayor parte de la actividad de usuario de Ethereum ya ocurre en L2, con costes muy inferiores a los de L1.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Si Bitcoin se vende como oro digital, Ether se disputa el papel de activo productivo: desde el Merge, quien hace staking recibe una rentabilidad pagada en el propio protocolo por ayudar a asegurarlo, algo más parecido a un bono soberano que a una materia prima. EIP-1559 quema parte de cada comisión, así que cuando la red se usa mucho la oferta de ETH puede llegar a contraerse —de ahí el eslogan «ultra sound money»—, aunque esto depende del volumen real de actividad en L1, que ha caído según ha crecido el uso de L2. Ahí aparece una tensión económica de fondo: las L2 le quitan a Ethereum L1 buena parte de los ingresos por comisiones que antes capturaba directamente, un debate abierto sobre si Ethereum captura suficiente valor de su propio éxito. El MEV (valor extraíble por quien ordena las transacciones) es, en términos económicos, una renta que se lleva quien controla la secuenciación, a costa del usuario final.",
      },
      {
        lens: "Legal",
        text: "Durante años la pregunta regulatoria clave en EE. UU. fue si Ether es un valor negociable (security) bajo el test Howey. En junio de 2018 William Hinman, entonces director de la SEC, dijo en un discurso —no una norma formal, pero muy citado— que las ventas actuales de Ether no son transacciones de valores porque la red ya es suficientemente descentralizada y ningún emisor central es esencial para su funcionamiento. El paso a Proof of Stake reabrió parte del debate: recibir recompensas por bloquear ETH se parece, para algunos, a un contrato de inversión con expectativa de beneficio a partir del esfuerzo de terceros (los validadores, los protocolos de staking líquido). En la UE, MiCA no resuelve esto de forma explícita para Ether: al no ser ART ni EMT, cae en «otros criptoactivos», con obligaciones ligeras, mientras que el debate sobre qué es «suficientemente descentralizado» sigue sin un test legal cerrado a ambos lados del Atlántico.",
      },
      {
        lens: "Ingeniería",
        text: "La EVM es una máquina de pila (stack machine): cada instrucción opera sobre los últimos valores empujados a la pila, un diseño simple de implementar y de verificar formalmente, aunque no siempre el más eficiente en gas. Su función como estándar de facto —más que el propio Ethereum— es lo que ha permitido que Solidity, Vyper o Huff compilen todos al mismo bytecode y que una misma wallet o explorador funcione en decenas de cadenas «EVM-compatibles». La hoja de ruta técnica sigue evolucionando: los verkle trees prometen que un nodo pueda validar el estado sin almacenarlo entero (statelessness), y la abstracción de cuentas (ERC-4337 y su sucesor nativo en el protocolo) busca que una cuenta pueda tener lógica propia —multisig, recuperación social, pago de gas en otro token— sin depender de una clave privada única como única puerta de entrada.",
      },
      {
        lens: "Cypherpunk",
        text: "Vitalik Buterin escribía en Bitcoin Magazine antes de proponer, en 2013, algo que Bitcoin no podía ser por diseño: una blockchain programable de propósito general. Es una extensión directa, no una ruptura, del proyecto cypherpunk de minimizar la confianza —solo que aplicado no únicamente a mover valor, sino a ejecutar cualquier lógica que dos partes quieran acordar sin un árbitro. El episodio que mejor retrata las tensiones internas de esa cultura fue el hackeo de The DAO en 2016: una parte de la comunidad defendió la inmutabilidad a ultranza («el código es la ley», el principio cypherpunk más literal) y otra impulsó un hard fork para revertir el robo, lo que dividió la cadena en Ethereum y Ethereum Classic. No hubo una respuesta «correcta» según los propios principios cypherpunk —inmutabilidad y minimización de confianza chocaban entre sí— y ese desacuerdo sigue siendo un caso de estudio obligado sobre los límites prácticos de «el código es la ley».",
      },
      {
        lens: "Banca y finanzas",
        text: "JPMorgan construyó su propia cadena basada en Ethereum (primero Quorum, hoy integrada en su plataforma Kinexys/Onyx) para liquidación interbancaria privada, la prueba de que la tecnología interesaba a la banca mucho antes que el activo. Hoy Ethereum es, además, el sustrato preferido para fondos tokenizados institucionales —el fondo BUIDL de BlackRock se emite sobre Ethereum— y para el ether mismo: los ETFs al contado de ETH aprobados en 2024 dieron acceso institucional regulado. La banca, sin embargo, lo trata con cautela regulatoria: el marco de Basilea de riesgo de crédito para bancos clasifica a Ether como criptoactivo «Grupo 2b» (sin respaldo, alta volatilidad) y exige un colchón de capital del 1250% de la exposición —el trato más duro posible—, muy distinto del que reciben los activos tradicionales tokenizados sobre la misma red. Es la paradoja actual: la infraestructura de Ethereum gusta a la banca; el activo ETH, todavía no tanto.",
      },
    ],
    concepts: [
      {
        term: "EVM",
        definition:
          "Máquina virtual de pila que define cómo se ejecuta el bytecode de los contratos. Es el estándar de facto: muchas cadenas son «EVM-compatibles».",
      },
      {
        term: "EOA vs. cuenta de contrato",
        definition:
          "La cuenta externa la controla una clave privada y puede iniciar transacciones; la de contrato la controla su código y solo actúa cuando la llaman.",
      },
      {
        term: "Gas",
        definition:
          "Unidad que mide el coste computacional de una operación. El coste total en ether es gas usado × (base fee + priority fee).",
      },
      {
        term: "EIP-1559",
        definition:
          "Reforma del mercado de comisiones (2021): base fee dinámica que se quema + propina al validador. Hace las comisiones más predecibles.",
      },
      {
        term: "Rollup (L2)",
        definition:
          "Cadena que procesa transacciones fuera de L1 y publica en ella datos y pruebas. Optimistic (pruebas de fraude) o ZK (pruebas de validez).",
      },
    ],
    quote: {
      text: "What Ethereum intends to provide is a blockchain with a built-in fully fledged Turing-complete programming language that can be used to create 'contracts'.",
      author: "Vitalik Buterin",
      source: "Ethereum Whitepaper (2014)",
    },
    lessons: [
      {
        title: "Cuentas y la EVM",
        content: [
          "Ethereum distingue dos tipos de cuenta. Las cuentas externas (EOA, externally owned accounts) están controladas por una clave privada, igual que en Bitcoin, y son las únicas que pueden iniciar una transacción. Las cuentas de contrato no tienen clave privada: las controla su propio código, y solo actúan cuando otra cuenta (externa o de contrato) las llama. Toda acción en Ethereum, por larga y compleja que sea la cadena de llamadas entre contratos, arranca siempre en una transacción firmada por una EOA.",
          "La Ethereum Virtual Machine (EVM) es la máquina de estados que ejecuta el código de los contratos de forma idéntica en todos los nodos de la red: es una máquina de pila (stack-based), con un conjunto de instrucciones (opcodes) de bajo nivel sobre las que se compilan lenguajes de más alto nivel como Solidity o Vyper. Que la EVM sea un estándar bien definido —no solo la implementación de Ethereum, sino una especificación que otras redes también adoptan— es lo que permite que una misma wallet, un mismo explorador de bloques o una misma herramienta de desarrollo funcionen en decenas de cadenas «EVM-compatibles» sin cambios.",
          "El estado global de Ethereum —los saldos de todas las cuentas, el almacenamiento de cada contrato, el código desplegado— se actualiza de forma determinista tras cada bloque: dado el mismo estado inicial y las mismas transacciones, cualquier nodo llega exactamente al mismo estado final, sin margen de ambigüedad. Esa propiedad, el determinismo total de la ejecución, es la que permite que miles de nodos independientes, sin comunicarse entre sí durante la ejecución, terminen de acuerdo sobre el resultado.",
        ],
      },
      {
        title: "Gas y transacciones",
        content: [
          "Ejecutar código en miles de nodos a la vez no puede ser gratis: cada operación de la EVM —sumar dos números, leer de almacenamiento, llamar a otro contrato— tiene asignado un coste en gas, una unidad que mide el trabajo computacional que exige. El coste total de una transacción en ether es el gas efectivamente consumido multiplicado por el precio del gas en ese momento, que fluctúa según cuánta gente compite por espacio en el siguiente bloque.",
          "Desde EIP-1559 (agosto de 2021), la comisión se divide en dos partes: una base fee que se calcula algorítmicamente según qué tan lleno estuvo el bloque anterior (sube si hay congestión, baja si hay hueco) y que se quema —desaparece de la circulación, en vez de ir a un minero o validador— y una priority fee o propina, que sí va al validador como incentivo para incluir tu transacción antes que otras. Este diseño hace las comisiones más predecibles que el sistema de subasta pura anterior y liga directamente el uso de la red a una presión deflacionaria sobre la oferta de ETH.",
          "El gas también actúa como salvaguarda técnica: cada transacción especifica un límite de gas que el emisor está dispuesto a pagar, y si la ejecución lo agota antes de terminar, la transacción entera revierte —deshaciendo cualquier cambio de estado que hubiera hecho hasta ese punto, aunque el gas ya consumido no se devuelve—. Sin ese límite, un bucle infinito accidental en un contrato podría colgar la red entera; con él, en el peor caso, cuesta dinero pero no compromete el resto del sistema.",
        ],
      },
      {
        title: "El modelo de world computer",
        content: [
          "Vitalik Buterin resumió la idea central de Ethereum en su whitepaper de 2014: en vez de una red especializada solo en mover un activo (como Bitcoin), una blockchain con un lenguaje de programación Turing-completo integrado puede ejecutar cualquier programa cuyo resultado todos los nodos verifiquen y acuerden de la misma manera. De ahí la metáfora de la «world computer»: no es que exista un ordenador físico en algún sitio, es que la red entera se comporta, de cara al desarrollador, como si fuera un único ordenador compartido, siempre encendido, cuyo estado nadie controla en solitario.",
          "Esa generalización tiene un coste: un ordenador compartido por miles de participantes que deben llegar todos al mismo resultado no puede ser tan rápido ni tan barato como un servidor centralizado. Ethereum acepta ese coste a cambio de la propiedad que le interesa: cualquiera puede desplegar un programa (un contrato) sin pedir permiso a nadie, y ese programa seguirá ejecutándose exactamente como se escribió mientras exista la red, sin que una empresa pueda cambiarlo, censurarlo o apagarlo unilateralmente.",
          "En la práctica, este modelo ha dado lugar a categorías enteras de aplicaciones que no existían antes: mercados financieros sin intermediario (DeFi, módulo 5), tokens que representan activos o derechos (módulo 6), organizaciones cuyas reglas de gobierno son código auditable en vez de estatutos en un cajón, y NFTs que certifican la propiedad única de un activo digital. Todas comparten la misma base técnica descrita en esta lección: cuentas, EVM, gas y ejecución determinista.",
        ],
      },
      {
        title: "De Ethereum a las L2",
        content: [
          "Ethereum L1 —la cadena principal— prioriza deliberadamente seguridad y descentralización sobre rendimiento: procesa del orden de 15-20 transacciones por segundo, muy por debajo de lo que exigiría un uso masivo. En vez de resolver esto agrandando los bloques (lo que encarecería correr un nodo y centralizaría la red, el mismo trilema del módulo 2), la comunidad de Ethereum decidió escalar en capas adicionales por encima de L1.",
          "Un rollup ejecuta las transacciones fuera de la cadena principal, en su propio entorno, y luego publica en L1 los datos necesarios para reconstruir ese estado y una prueba de que la ejecución fue correcta. Los rollups optimistas (Arbitrum, Optimism) asumen que las transacciones son válidas por defecto y dejan una ventana de tiempo para que cualquiera pueda presentar una «prueba de fraude» si detecta un error; los rollups de conocimiento cero o zk-rollups (zkSync, Starknet) adjuntan directamente una prueba criptográfica de validez, verificable en segundos, sin necesitar ese periodo de impugnación.",
          "A 2026, según los datos que recopila L2BEAT, la mayoría de las transacciones de usuario del ecosistema Ethereum ya ocurren en L2, con comisiones muy inferiores a las de L1 porque el coste de publicar datos comprimidos en L1 se reparte entre miles de transacciones agrupadas en un solo lote. Ethereum L1 se ha ido especializando, cada vez más, en su papel de capa de liquidación y de disponibilidad de datos —la base de seguridad sobre la que se apoyan las L2— en vez de en procesar directamente cada transacción individual de cada usuario.",
        ],
      },
    ],
    outcomes: [
      "Distinguir cuentas externas de contratos",
      "Explicar para qué sirve el gas y cómo se calcula",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=Clw-qf1sUZg", source: "Ethereum", lang: "en" },
      { url: "https://www.youtube.com/watch?v=d5Ri3uPVA5w", source: "Bit2Me Academy", lang: "es" },
    ],
    bibliography: [
      {
        title: "Ethereum Whitepaper",
        author: "Vitalik Buterin",
        year: 2014,
        publisher: "Ethereum Foundation",
        url: "https://ethereum.org/en/whitepaper/",
      },
      {
        title: "Ethereum: A Secure Decentralised Generalised Transaction Ledger (Yellow Paper)",
        author: "Gavin Wood",
        year: "2014–2025",
        publisher: "ethereum.github.io",
        url: "https://ethereum.github.io/yellowpaper/paper.pdf",
      },
      {
        title: "EIP-1559: Fee market change for ETH 1.0 chain",
        author: "V. Buterin, E. Conner, R. Dudley, M. Slipper, I. Norden, A. Bakhta",
        year: 2019,
        publisher: "Ethereum Improvement Proposals",
        url: "https://eips.ethereum.org/EIPS/eip-1559",
      },
      {
        title: "Gas and fees",
        author: "Ethereum.org",
        year: 2025,
        publisher: "Ethereum Foundation",
        url: "https://ethereum.org/en/developers/docs/gas/",
      },
      {
        title: "Scaling / estado de las L2 (datos en vivo)",
        author: "L2BEAT",
        year: 2026,
        publisher: "L2BEAT",
        url: "https://l2beat.com/scaling/summary",
      },
      {
        title: "Digital Asset Transactions: When Howey Met Gary (Plastic)",
        author: "William Hinman (SEC)",
        year: 2018,
        publisher: "U.S. Securities and Exchange Commission",
        url: "https://www.sec.gov/news/speech/speech-hinman-061418",
      },
      {
        title: "Cryptoasset exposures (SCO60) — Basel Framework",
        author: "Basel Committee on Banking Supervision",
        year: 2024,
        publisher: "Bank for International Settlements",
        url: "https://www.bis.org/committees/bcbs/basel-framework/standard/sco/60/inforce/2026-01-01/published/2024-11-27",
      },
    ],
  },
  {
    slug: "smart-contracts",
    number: 4,
    title: "Smart contracts",
    summary:
      "Programar acuerdos que se ejecutan solos, con Solidity y los estándares ERC.",
    duration: "4 h",
    points: 15,    sources:
      "A partir de los ensayos de Nick Szabo, la documentación de Solidity y de OpenZeppelin, los estándares EIP-20/721/1155, y los cursos de Solidity y seguridad de Cyfrin Updraft.",
    overview: [
      "El término «smart contract» lo acuñó Nick Szabo en los años 90 para describir protocolos que ejecutan las cláusulas de un acuerdo automáticamente. En una blockchain programable, un contrato inteligente es simplemente código y estado desplegados en una dirección: cualquiera puede llamarlo, todos ven su lógica y el resultado lo garantiza la red, no una autoridad.",
      "En Ethereum el lenguaje dominante es Solidity, que compila a bytecode EVM. Un contrato define variables de estado (persisten en el almacenamiento), funciones (que leen o modifican ese estado) y eventos (registros que las aplicaciones escuchan). Propiedades importantes: la ejecución es determinista, el almacenamiento es caro, y el código, una vez desplegado, es difícil o imposible de cambiar salvo que se diseñe con patrones de actualización (proxies).",
      "La interoperabilidad viene de los estándares ERC. ERC-20 define una interfaz común para tokens fungibles (balanceOf, transfer, approve); ERC-721, para activos no fungibles (NFT) con identificadores únicos; ERC-1155, un contrato que gestiona muchos tipos de token a la vez, fungibles y no. Gracias a ellos, una wallet o un exchange integran cualquier token nuevo sin código a medida.",
      "El poder de ejecutar valor sin intermediarios convierte cada error en un riesgo económico. Vulnerabilidades clásicas —reentrancy (el caso The DAO, 2016), errores de control de acceso, desbordamientos aritméticos, dependencia de oráculos manipulables— han costado miles de millones. La práctica profesional se apoya en librerías auditadas (OpenZeppelin), pruebas exhaustivas y fuzzing (módulo 8), y auditorías externas antes de manejar fondos reales.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Un smart contract reduce lo que Oliver Williamson llamaba costes de transacción: negociar, vigilar y hacer cumplir un acuerdo. Si el propio código ejecuta el resultado, sobra buena parte del coste de vigilancia y de la necesidad de acudir a un tribunal para forzar el cumplimiento. El precio de esa ventaja es la rigidez: la teoría de los contratos incompletos (Oliver Hart) recuerda que ningún acuerdo puede prever todos los escenarios futuros, y un contrato tradicional deja margen a la interpretación de un juez cuando pasa algo no previsto, mientras que el código ejecuta literalmente lo que dice, para bien y para mal. El gas añade una fricción económica real a cualquier lógica on-chain —cada operación cuesta dinero de verdad—, y ha surgido un mercado de seguros paramétricos (Nexus Mutual y similares) para cubrir precisamente el riesgo de que un contrato, aunque «funcione como está escrito», tenga un fallo que cueste fondos reales.",
      },
      {
        lens: "Legal",
        text: "¿Es un smart contract un contrato en sentido legal? El UK Jurisdiction Taskforce respondió que sí en 2019: un acuerdo codificado puede ser legalmente vinculante si cumple los requisitos habituales (oferta, aceptación, causa), sea cual sea el lenguaje —natural o de programación— en que se exprese. En la práctica se distingue entre «smart legal contracts» (código que ejecuta y refleja un acuerdo legal redactado en paralelo) y contratos puramente en código sin ese envoltorio, donde la interpretación en caso de disputa es mucho más incierta. La pregunta de responsabilidad sigue abierta: si un bug causa una pérdida, ¿responde quien escribió el contrato, quien lo desplegó, el auditor que no lo detectó, o nadie porque «el código es la ley»? No hay una respuesta uniforme todavía, y es distinta según la jurisdicción y si el contrato gestiona activos regulados (donde MiCA y la responsabilidad del CASP sí entran en juego) o no.",
      },
      {
        lens: "Ingeniería",
        text: "Más allá de las pruebas y el fuzzing, la ingeniería de smart contracts de mayor garantía usa verificación formal: herramientas como Certora o el K framework prueban matemáticamente que un contrato cumple una especificación para todas las entradas posibles, no solo para los casos de test escritos a mano —el enfoque más riguroso disponible, aunque caro y lento de aplicar a sistemas grandes. La tensión entre inmutabilidad y capacidad de corregir errores se resuelve con patrones de proxy, pero cada patrón de actualización introduce su propio riesgo: quien controla la clave de actualización puede, en la práctica, cambiar la lógica del contrato después de que los usuarios ya confiaron en la versión original, así que cualquier auditoría seria revisa con lupa quién tiene esas llaves. La optimización de gas —empaquetar variables en el mismo slot de almacenamiento, usar calldata en vez de memory cuando es posible— es una disciplina de ingeniería propia, porque en la EVM cada operación tiene un coste medible y optimizarlo no es un lujo sino parte del diseño.",
      },
      {
        lens: "Cypherpunk",
        text: "Nick Szabo definió «smart contract» en 1994, mucho antes de que existiera una blockchain donde ejecutarlo, con una analogía que sigue siendo la mejor introducción al concepto: una máquina expendedora es un contrato rudimentario porque ejecuta el intercambio (moneda por producto) sin que haga falta confiar en el vendedor. Su idea era que un protocolo informático podía «hacer que romper el acuerdo salga caro», sustituyendo la confianza en la otra parte por una garantía mecánica. Szabo es también el mismo autor de bit gold (1998), un diseño de dinero digital escaso que no llegó a implementarse pero que anticipaba varias piezas de Bitcoin, lo que conecta directamente este módulo con el primero: la misma cabeza que imaginó cómo automatizar acuerdos imaginó también cómo automatizar la escasez digital, dos caras del mismo proyecto cypherpunk de necesitar cada vez menos confianza en terceros.",
      },
      {
        lens: "Banca y finanzas",
        text: "La banca de inversión lleva años tratando de llevar los derivados a smart contracts: ISDA, la asociación que redacta el contrato marco que rige el mercado global de derivados OTC, publicó en 2018 su whitepaper «Smart Derivatives Contracts: From Concept to Construction» y desarrolla desde entonces el Common Domain Model (CDM), una representación estándar y ejecutable por máquina de todo el ciclo de vida de un derivado, pensada para que distintas plataformas (con o sin blockchain) puedan automatizar pagos, entregas y eventos de crédito sin reinterpretar cada una el mismo contrato a su manera. La motivación es muy concreta: hoy buena parte del coste operativo de los derivados viene de que cada banco interpreta y reconcilia manualmente el mismo contrato en paralelo; un smart contract compartido —o al menos un modelo de datos compartido como el CDM— elimina esa duplicación. Es una automatización mucho más conservadora que un contrato público en Ethereum, pero persigue exactamente el mismo objetivo de fondo: que el acuerdo se ejecute solo.",
      },
    ],
    concepts: [
      {
        term: "Solidity",
        definition:
          "Lenguaje de alto nivel orientado a contratos para la EVM. Tipado estático, sintaxis parecida a C/JavaScript; compila a bytecode.",
      },
      {
        term: "ERC-20",
        definition:
          "Estándar de token fungible: una interfaz mínima (transfer, approve, balanceOf…) que hace intercambiables todos los tokens entre aplicaciones.",
      },
      {
        term: "ERC-721 / ERC-1155",
        definition:
          "721: un token único por identificador (NFT). 1155: un solo contrato para múltiples colecciones y tipos, con transferencias por lotes.",
      },
      {
        term: "Reentrancy",
        definition:
          "Ataque en el que un contrato externo vuelve a llamar a la función vulnerable antes de que esta actualice su estado. Se mitiga con el patrón checks-effects-interactions y guardas.",
      },
      {
        term: "Inmutabilidad y proxies",
        definition:
          "El código desplegado no cambia; para poder actualizarlo se separa el almacenamiento (proxy) de la lógica (implementación), con el coste de más complejidad y superficie de ataque.",
      },
    ],
    quote: {
      text: "I call these new contracts 'smart' because they are far more functional than their inanimate paper-based ancestors. No use of artificial intelligence is implied.",
      author: "Nick Szabo",
      source: "Smart Contracts: Building Blocks for Digital Markets (1996)",
    },
    lessons: [
      {
        title: "Qué es un smart contract",
        content: [
          "Nick Szabo acuñó el término «smart contract» en 1994, mucho antes de que existiera una blockchain donde ejecutarlo, para describir protocolos informáticos que ejecutan por sí mismos las cláusulas de un acuerdo. Su analogía favorita era la máquina expendedora: introduces la moneda correcta, el mecanismo entrega el producto, sin que haga falta confiar en la buena fe de un vendedor humano. En una blockchain programable, esa idea se vuelve literal: un smart contract es código y estado almacenados en una dirección de la red, que cualquiera puede llamar y cuyo comportamiento garantiza el propio protocolo, no una empresa ni un notario.",
          "Un contrato define variables de estado (datos que persisten entre llamadas, almacenados de forma permanente en la blockchain), funciones (que leen ese estado o lo modifican) y eventos (registros que quedan grabados en el log de la transacción y que las aplicaciones externas pueden escuchar para reaccionar sin tener que consultar el estado completo constantemente). Tres propiedades lo distinguen de un programa normal: la ejecución es determinista y verificable por cualquier nodo, el almacenamiento es caro (cada byte que persiste en el estado global cuesta gas, así que el buen diseño minimiza lo que se guarda on-chain), y el código, una vez desplegado, es —por defecto— inmutable.",
          "Esa inmutabilidad por defecto es, a la vez, la mayor garantía y el mayor riesgo del modelo: nadie puede cambiar unilateralmente las reglas después de que hayas confiado en ellas, pero tampoco hay forma sencilla de corregir un error una vez el contrato está en producción salvo que se haya diseñado explícitamente para poder actualizarse (con los patrones de proxy que se ven más adelante en el itinerario Desarrollo). Por eso escribir un smart contract no se parece tanto a escribir software convencional como a redactar un contrato legal: cada palabra —cada línea— tiene que estar bien pensada porque corregirla después no siempre es una opción.",
        ],
      },
      {
        title: "Fundamentos de Solidity",
        content: [
          "Solidity es el lenguaje dominante para escribir contratos en la EVM: de sintaxis inspirada en JavaScript y C++, tipado estático (cada variable declara su tipo, lo que atrapa muchos errores antes de desplegar) y orientado a contratos como unidad organizativa central, de forma parecida a como otros lenguajes se organizan en torno a clases. Un fichero .sol se compila a bytecode EVM mediante el compilador oficial (solc), junto con un ABI (Application Binary Interface) que describe qué funciones expone el contrato y cómo llamarlas desde fuera.",
          "Los tipos de dato reflejan las limitaciones y prioridades de un entorno donde cada operación cuesta gas: enteros de tamaño fijo (uint256, int8...) en vez de números de precisión arbitraria, direcciones como tipo nativo (address), y una distinción explícita entre dónde vive un dato —storage (persistente, caro), memory (temporal durante la ejecución, más barato) y calldata (datos de entrada de la transacción, de solo lectura y el más barato de los tres)— que el propio lenguaje obliga a declarar y que afecta directamente al coste de gas de una función.",
          "El control de errores en Solidity moderno se hace con custom errors (más baratos en gas que los strings de revert tradicionales) y con las funciones require, revert y assert, que deshacen toda la transacción si una condición no se cumple. Y como el lenguaje evoluciona con relativa rapidez —nuevas versiones del compilador añaden funcionalidad y corrigen vulnerabilidades conocidas de versiones anteriores—, fijar la versión exacta del compilador en cada contrato (pragma solidity) es una práctica estándar para que el comportamiento no cambie de forma inesperada entre entornos.",
        ],
      },
      {
        title: "Estándares ERC-20 / 721 / 1155",
        content: [
          "Un estándar ERC (Ethereum Request for Comment) es, ante todo, un acuerdo sobre qué funciones debe exponer un contrato para que otras aplicaciones —wallets, exchanges, otros contratos— sepan cómo interactuar con él sin necesitar código a medida para cada token nuevo. ERC-20, propuesto en 2015 por Fabian Vogelsteller y Vitalik Buterin, define la interfaz mínima de un token fungible: transfer, transferFrom, approve, balanceOf, totalSupply. Gracias a esa interfaz común, una wallet puede mostrar el saldo de cualquier token ERC-20 sin que sus desarrolladores hayan tenido que integrarlo uno por uno.",
          "ERC-721 (2018) resuelve el caso opuesto: activos no fungibles, donde cada unidad tiene un identificador único (tokenId) y no es intercambiable 1:1 con otra unidad del mismo contrato —un NFT, en el lenguaje popular—. Se usa tanto para arte digital como, cada vez más, para representar activos del mundo real tokenizados (módulo 6) donde cada token corresponde a un activo específico y distinguible, no a una unidad genérica.",
          "ERC-1155, desarrollado originalmente por el equipo de Enjin, resuelve un problema práctico que ni ERC-20 ni ERC-721 cubrían bien: un solo contrato que gestione múltiples tipos de token —fungibles y no fungibles a la vez— con transferencias por lotes (batch transfers) que mueven varios tokens en una sola transacción, ahorrando gas frente a hacerlo uno a uno. Es el estándar habitual en videojuegos on-chain (donde un jugador puede tener cientos de objetos de tipos distintos) y en colecciones grandes de activos tokenizados.",
        ],
      },
      {
        title: "Patrones y errores comunes",
        content: [
          "El patrón de diseño más importante en Solidity es checks-effects-interactions: primero validar las condiciones (checks), después actualizar el estado propio del contrato (effects), y solo al final llamar a un contrato externo (interactions). Invertir ese orden es la causa directa del ataque de reentrancy que permitió el hackeo de The DAO en 2016: un contrato llamaba a una dirección externa para enviarle fondos antes de actualizar su propio registro de saldos, y esa dirección externa, maliciosa, volvía a llamar a la función original —que todavía veía el saldo antiguo— repitiendo el retiro varias veces antes de que la primera llamada terminara de ejecutarse.",
          "Otras familias de errores clásicas incluyen los fallos de control de acceso (una función sensible, como retirar fondos o cambiar un parámetro crítico, sin ninguna comprobación de quién la llama), los desbordamientos aritméticos (mitigados de forma automática desde Solidity 0.8.0, que revierte por defecto si una operación se sale del rango del tipo), y la dependencia de oráculos de precio manipulables, donde un atacante infla o desinfla artificialmente el precio que un contrato usa como referencia —normalmente mediante un préstamo relámpago— para forzar una liquidación o una operación ventajosa antes de que el precio vuelva a la normalidad.",
          "La respuesta profesional a este historial de incidentes —que acumula miles de millones de dólares perdidos desde 2016— combina varias capas: reutilizar librerías auditadas y ampliamente probadas (OpenZeppelin Contracts, en vez de reescribir lógica de token o de control de acceso desde cero), escribir pruebas exhaustivas incluyendo fuzzing (módulo 8 y itinerario Desarrollo), y pasar por una auditoría externa antes de manejar fondos reales de terceros. Ninguna capa por sí sola es suficiente; es la combinación de las tres lo que reduce el riesgo a un nivel razonable.",
        ],
      },
    ],
    outcomes: [
      "Leer y entender un contrato ERC-20 sencillo",
      "Identificar vulnerabilidades habituales",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=yN3zpI3sNAE", source: "Chainlink", lang: "es" },
    ],
    bibliography: [
      {
        title: "Smart Contracts: Building Blocks for Digital Markets",
        author: "Nick Szabo",
        year: 1996,
        publisher: "Satoshi Nakamoto Institute (reedición)",
        url: "https://nakamotoinstitute.org/library/smart-contracts/",
      },
      {
        title: "Solidity — Documentación oficial",
        author: "Solidity Team",
        year: 2025,
        publisher: "Ethereum Foundation",
        url: "https://docs.soliditylang.org/",
      },
      {
        title: "OpenZeppelin Contracts — Documentación",
        author: "OpenZeppelin",
        year: 2025,
        publisher: "OpenZeppelin",
        url: "https://docs.openzeppelin.com/contracts",
      },
      {
        title: "ERC-20 Token Standard (EIP-20)",
        author: "Fabian Vogelsteller, Vitalik Buterin",
        year: 2015,
        publisher: "Ethereum Improvement Proposals",
        url: "https://eips.ethereum.org/EIPS/eip-20",
      },
      {
        title: "Solidity Smart Contract Development (curso gratuito)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/solidity",
      },
      {
        title: "Smart Contract Security / Auditing (curso gratuito)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/security",
      },
      {
        title: "Legal Statement on Cryptoassets and Smart Contracts",
        author: "UK Jurisdiction Taskforce",
        year: 2019,
        publisher: "LawtechUK",
        url: "https://technation.io/wp-content/uploads/2019/11/6.6056_JO_Cryptocurrencies_Statement_FINAL_WEB_111119-1.pdf",
      },
      {
        title: "Smart Derivatives Contracts: From Concept to Construction",
        author: "ISDA",
        year: 2018,
        publisher: "International Swaps and Derivatives Association",
        url: "https://www.isda.org/a/cHvEE/Smart-Derivatives-Contracts-From-Concept-to-Construction-Oct-2018.pdf",
      },
    ],
  },
  {
    slug: "defi",
    number: 5,
    title: "DeFi",
    summary:
      "Finanzas descentralizadas: exchanges automáticos, préstamos y stablecoins.",
    duration: "4 h",
    points: 15,    sources:
      "A partir del artículo de Fabian Schär (Federal Reserve Bank of St. Louis, 2021), los whitepapers de Uniswap y Aave, el Education Hub de Chainlink y datos de DefiLlama (2026).",
    overview: [
      "DeFi es un conjunto de aplicaciones financieras construidas como contratos inteligentes públicos: cualquiera puede usarlas o integrarlas sin pedir permiso y sin un intermediario que custodie los fondos. Fabian Schär, en la revista de la Reserva Federal de San Luis (2021), la describe como una infraestructura financiera abierta y componible que puede aumentar la eficiencia y la transparencia, pero que también introduce riesgos nuevos —de contrato, de oráculo y de escalabilidad.",
      "El bloque básico es el creador de mercado automático (AMM). En lugar de un libro de órdenes, un pool contiene dos activos y una fórmula (en Uniswap v2, x·y = k) fija el precio según la proporción de reservas. Quien aporta liquidez cobra comisiones, pero se expone a la pérdida impermanente cuando los precios se mueven. Uniswap v3 añadió liquidez concentrada en rangos para mejorar la eficiencia de capital.",
      "Sobre los AMM se apilan más primitivas: protocolos de préstamo sobrecolateralizado (Aave, Compound) donde los tipos se ajustan por utilización y las posiciones se liquidan si el colateral cae; stablecoins, que fijan su valor a una moneda —respaldadas por reservas (USDC), sobrecolateralizadas on-chain (DAI) o algorítmicas (el colapso de UST en 2022 mostró su fragilidad)—; y agregadores que combinan todo lo anterior. Esta composabilidad es potente y a la vez propaga los fallos: un error en una pieza puede arrastrar a las demás.",
      "Los riesgos son concretos y hay que saber evaluarlos: bugs en contratos, manipulación de oráculos de precio (de ahí la importancia de oráculos descentralizados como Chainlink), ataques de préstamo relámpago, riesgo de gobernanza y de puentes entre cadenas, y riesgo regulatorio. A 2026 el valor total bloqueado (TVL) en DeFi se mide en cientos de miles de millones de dólares según DefiLlama, con Ethereum y sus L2 concentrando la mayor parte.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Un banco tradicional empaqueta en una sola entidad la transformación de plazos (depósitos a la vista financian préstamos a largo plazo), la evaluación de crédito, la custodia y el emparejamiento entre ahorradores y prestatarios. DeFi «desempaqueta» esas funciones en protocolos separados y componibles: un contrato hace de custodio, otro fija el tipo de interés por oferta y demanda pura (sin un banco central marcando un tipo de referencia), otro evalúa el riesgo mediante colateralización algorítmica en vez de un analista humano. Esa desagregación es eficiente pero también reflexiva: durante el «DeFi summer» de 2020-2021, protocolos que repartían su propio token como incentivo de liquidez generaron rendimientos anuales de varios dígitos que no reflejaban ingresos reales del protocolo, sino emisión de un token cuyo valor dependía de que siguiera entrando dinero nuevo —un patrón clásico de burbuja que el mercado corrigió con fuerza en 2022.",
      },
      {
        lens: "Legal",
        text: "MiCA deja fuera de su ámbito, de forma expresa, las finanzas «totalmente descentralizadas» sin ningún intermediario identificable, a la espera de un informe específico de la Comisión Europea sobre cómo regularlas —lo que significa que buena parte de DeFi opera hoy en un vacío regulatorio real dentro de la UE, no solo aparente. El FATF, sin embargo, no acepta que «no hay nadie a quien pedir cuentas»: su guía exige identificar una parte responsable (quien opera el frontend, controla las claves de administración o se beneficia económicamente) para las obligaciones AML, aunque el protocolo se presente como descentralizado. El caso más extremo de esta tensión fue Tornado Cash: la OFAC de EE. UU. sancionó en 2022 el propio contrato inteligente —no a una persona—, una medida sin precedentes que un tribunal de apelación revocó en 2024 por considerar que un contrato inmutable no es «propiedad» sancionable bajo la ley invocada, con la retirada formal de la sanción en 2025. El episodio deja claro que la pregunta de a quién se puede responsabilizar en DeFi sigue sin resolverse.",
      },
      {
        lens: "Ingeniería",
        text: "El diseño de oráculos es, en sí mismo, un problema de ingeniería de sistemas distribuidos: Chainlink agrega precios de múltiples fuentes independientes, descarta valores atípicos y solo actualiza el precio on-chain cuando se supera un umbral de desviación, para que manipular el oráculo exija corromper muchas fuentes a la vez, no una sola. Los préstamos relámpago son una primitiva de doble filo que solo existe gracias a la atomicidad de una transacción blockchain: permiten arbitraje legítimo entre mercados en el mismo bloque, pero también entregan a un atacante capital casi ilimitado durante una única transacción para manipular un mercado con poca liquidez. Por eso la auditoría de un protocolo DeFi no termina en el código: firmas como Gauntlet simulan por separado el riesgo económico del sistema —qué pasa si el precio de un colateral cae un 40 % en una hora, si hay suficiente liquidez para liquidar posiciones sin causar una cascada—, una capa de análisis distinta y complementaria a la auditoría de seguridad del contrato.",
      },
      {
        lens: "Cypherpunk",
        text: "DeFi es, hasta la fecha, la expresión más completa del «sé tu propio banco» que perseguían los cypherpunks: el dinero electrónico de David Chaum en los 80 seguía necesitando un emisor central de confianza (DigiCash); un protocolo DeFi no. Cualquiera puede leer el código de un protocolo, bifurcarlo (fork) y lanzar su propia versión sin pedir permiso a nadie —los «money legos» son la versión financiera de que «los cypherpunks escriben código» en vez de esperar autorización. Pero la práctica revela una brecha entre la retórica y la realidad: muchísimos protocolos «descentralizados» dependen todavía de una multisig de unos pocos desarrolladores con capacidad de pausar el contrato o cambiar parámetros críticos, justo el tipo de punto único de control que el proyecto cypherpunk quería eliminar. Reconocer esa brecha —y no dar por hecho que «DeFi» significa automáticamente «sin intermediarios»— es parte de evaluar cualquier protocolo con rigor.",
      },
      {
        lens: "Banca y finanzas",
        text: "La banca no se ha quedado fuera mirando: en Project Guardian, JPMorgan ejecutó junto a la Autoridad Monetaria de Singapur operaciones de cambio de divisa y de fondos tokenizados usando protocolos DeFi adaptados sobre una red pública, probando si la liquidez y la composabilidad de DeFi pueden servir a instituciones reguladas sin sacrificar el cumplimiento. El propio BIS, en su influyente paper de 2021 «DeFi risks and the decentralisation illusion», advierte de que la necesidad de gobernanza hace inevitable cierto grado de centralización en cualquier protocolo DeFi que funcione a escala, y señala el apalancamiento alto, el descalce de liquidez y la falta de un prestamista de última instancia —el papel que en la banca tradicional amortigua los shocks— como vulnerabilidades estructurales. La comparación de tipos también mueve capital real: cuando el rendimiento de un protocolo de préstamo supera claramente lo que ofrece un depósito bancario tradicional, entra dinero institucional buscando ese diferencial, hasta que el riesgo adicional se hace evidente y el capital vuelve a salir.",
      },
    ],
    concepts: [
      {
        term: "AMM / pool de liquidez",
        definition:
          "Mercado sin libro de órdenes: una fórmula sobre las reservas de dos activos determina el precio. Los proveedores de liquidez cobran comisiones.",
      },
      {
        term: "Pérdida impermanente",
        definition:
          "Diferencia de valor entre mantener los activos en un pool AMM y mantenerlos en la wallet cuando su precio relativo cambia.",
      },
      {
        term: "Sobrecolateralización",
        definition:
          "Depositar más valor del que se pide prestado (p. ej. 150 %) para absorber la volatilidad; si el ratio cae, la posición se liquida.",
      },
      {
        term: "Stablecoin",
        definition:
          "Token que busca mantener un valor estable. Con reservas fiat (USDC), cripto-sobrecolateralizada (DAI) o algorítmica (históricamente frágil).",
      },
      {
        term: "Oráculo",
        definition:
          "Servicio que lleva datos externos (precios, tipos) a la cadena. Si es manipulable, todo el protocolo que depende de él es vulnerable.",
      },
    ],
    quote: {
      text: "DeFi is a competitive, permissionless, and composable financial ecosystem. It may lead to a paradigm shift in the financial industry and potentially contribute toward a more robust, open, and transparent financial infrastructure.",
      author: "Fabian Schär",
      source:
        "Decentralized Finance: On Blockchain- and Smart Contract-Based Financial Markets, Federal Reserve Bank of St. Louis Review (2021)",
    },
    lessons: [
      {
        title: "AMMs y DEXs",
        content: [
          "Un exchange descentralizado (DEX) permite intercambiar activos sin que una empresa custodie los fondos ni lleve el libro de órdenes. El diseño que popularizó esta idea es el creador de mercado automático (AMM): en vez de emparejar compradores y vendedores como en una bolsa tradicional, un pool de liquidez contiene dos activos y una fórmula matemática fija el precio de intercambio según la proporción entre ambos. Uniswap v2 usa la fórmula de producto constante, x·y=k: si alguien compra el activo X del pool, su cantidad baja y la de Y sube, y el producto de ambas cantidades se mantiene constante (salvo por la comisión cobrada), lo que hace subir automáticamente el precio de X cuanto más se compra.",
          "Quien aporta liquidez a un pool (LP, liquidity provider) deposita ambos activos en la proporción del pool y recibe a cambio un token que representa su parte, más una fracción de las comisiones que paga cada operación que pasa por ese pool. Uniswap v3 (2021) introdujo la liquidez concentrada: en vez de repartir el capital de un LP en todo el rango de precios posible (de cero a infinito), permite concentrarlo en un rango específico donde se espera que cotice el par, multiplicando la eficiencia de capital a cambio de exigir gestión activa —si el precio sale del rango elegido, esa posición deja de generar comisiones.",
          "Para pares de activos que deberían cotizar casi al mismo valor —dos stablecoins, o ETH y su versión envuelta—, la curva de producto constante genera más deslizamiento del necesario. Curve Finance resuelve esto con StableSwap, una invariante híbrida que combina suma constante (bajo deslizamiento cerca de la paridad) y producto constante (para absorber desequilibrios grandes sin quedarse sin liquidez en un extremo), optimizada específicamente para intercambios entre activos de valor similar.",
        ],
      },
      {
        title: "Lending y borrowing",
        content: [
          "Los protocolos de préstamo descentralizado —Aave y Compound son los más establecidos— funcionan sobre pools compartidos, no sobre préstamos peer-to-peer individuales: quien deposita un activo lo añade a un pool común y empieza a generar interés de inmediato; quien quiere pedir prestado deposita primero un colateral (en otro activo) y puede retirar en préstamo hasta un porcentaje de su valor, siempre por debajo del 100 %, es decir, sobrecolateralizado.",
          "El tipo de interés no lo fija ningún comité: se calcula algorítmicamente según la utilización del pool —qué porcentaje de lo depositado está prestado en un momento dado—. Cuando la utilización sube, el tipo que pagan los prestatarios sube también, lo que desincentiva pedir más préstamo y, a la vez, atrae más depósitos con la promesa de un interés mayor para los depositantes; el sistema tiende a un equilibrio sin intervención humana, el mismo mecanismo de mercado puro que se explora con más profundidad en el itinerario DeFi.",
          "Si el valor del colateral cae (o el de la deuda sube) hasta que el ratio entre ambos —el health factor— baja de 1, la posición queda expuesta a liquidación: cualquiera puede pagar parte de la deuda del prestatario a cambio de quedarse con su colateral a un precio con descuento (el bonus de liquidación), una recompensa que incentiva a terceros a mantener el sistema solvente sin que el protocolo necesite intervenir directamente. Este mecanismo funcionó de forma robusta incluso durante caídas de mercado abruptas, aunque exige que el oráculo de precios que alimenta el cálculo del health factor sea preciso y resistente a manipulación, el tema de la última lección de este módulo.",
        ],
      },
      {
        title: "Stablecoins",
        content: [
          "Una stablecoin busca mantener un valor estable, normalmente vinculado 1:1 al dólar, mediante mecanismos muy distintos entre sí. Las respaldadas por reservas fiat (USDC, de Circle; USDT, de Tether) mantienen efectivo y equivalentes —sobre todo letras del Tesoro a corto plazo— por cada unidad emitida, y su estabilidad depende de que esas reservas existan de verdad y sean auditables, algo que la legislación reciente (la GENIUS Act en EE. UU., el régimen de e-money tokens de MiCA en la UE) ha empezado a exigir formalmente en vez de dejarlo a la promesa del emisor.",
          "Las cripto-sobrecolateralizadas, con DAI de MakerDAO/Sky como referente, se generan depositando otro criptoactivo (ETH, por ejemplo) como colateral por encima del valor de la stablecoin emitida, con el mismo mecanismo de liquidación que un protocolo de préstamo si el colateral pierde valor. Son más resistentes a la censura porque no dependen de un emisor centralizado que pueda congelar fondos, pero heredan la volatilidad del colateral subyacente si el diseño de liquidación falla bajo estrés extremo.",
          "Las stablecoins algorítmicas, sin colateral real detrás o con un colateral parcial y un mecanismo de arbitraje para mantener la paridad, han demostrado ser las más frágiles: el colapso de UST (Terra) en mayo de 2022 —que perdió su vínculo con el dólar en cuestión de días y arrastró consigo decenas de miles de millones de dólares— sigue siendo el caso de estudio obligado sobre por qué un peg sin respaldo tangible puede sostenerse mientras haya confianza y romperse en cascada en cuanto esa confianza flaquea.",
        ],
      },
      {
        title: "Rendimiento y riesgo",
        content: [
          "El rendimiento en DeFi viene de fuentes reales y de fuentes que no lo son. Las comisiones de trading de un AMM y los intereses de un protocolo de préstamo son ingresos genuinos, pagados por otros usuarios del protocolo. Las recompensas en el token propio del protocolo (liquidity mining) no lo son necesariamente: son emisión nueva, y un rendimiento anual de tres dígitos pagado así suele ser insostenible en cuanto el precio de ese token deja de subir o el protocolo deja de emitir al mismo ritmo —la distinción entre ambas fuentes es el primer filtro para evaluar cualquier oportunidad de rendimiento en DeFi.",
          "El riesgo técnico incluye bugs de contrato (la causa más citada de pérdidas grandes) y manipulación de oráculos: si el precio que usa un protocolo para calcular colateral o para liquidar posiciones se puede mover artificialmente —a menudo con un préstamo relámpago que infla temporalmente el precio en un mercado con poca liquidez—, un atacante puede forzar liquidaciones injustas o pedir prestado muchísimo más de lo que su colateral real vale. Por eso los protocolos serios usan oráculos descentralizados como Chainlink, que agregan precios de múltiples fuentes independientes en vez de depender de un único mercado manipulable.",
          "El riesgo de gobernanza, de puentes entre cadenas y de composabilidad completan el cuadro: quien controla las claves de administración de un protocolo (a menudo una multisig de pocos desarrolladores, pese a llamarse «descentralizado») puede, en teoría, cambiar parámetros críticos o incluso vaciar fondos; los puentes que mueven activos entre blockchains han sido, históricamente, uno de los vectores de ataque más costosos del sector; y como los protocolos DeFi se integran unos con otros libremente, un fallo en uno puede propagarse a todos los que dependen de él. Evaluar una posición en DeFi con seriedad exige mirar las cuatro categorías de riesgo a la vez, no solo el rendimiento anunciado.",
        ],
      },
    ],
    outcomes: [
      "Explicar cómo un AMM fija precios sin libro de órdenes",
      "Evaluar los riesgos de una posición en DeFi",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=ax8Za8qJUAg", source: "Chainlink", lang: "en" },
      { url: "https://www.youtube.com/watch?v=mZSQ1lP1TKk", source: "Bit2Me Academy", lang: "es" },
    ],
    bibliography: [
      {
        title:
          "Decentralized Finance: On Blockchain- and Smart Contract-Based Financial Markets",
        author: "Fabian Schär",
        year: 2021,
        publisher: "Federal Reserve Bank of St. Louis Review",
        url: "https://research.stlouisfed.org/publications/review/2021/02/05/decentralized-finance-on-blockchain-and-smart-contract-based-financial-markets",
      },
      {
        title: "Uniswap v2 Core (whitepaper)",
        author: "Hayden Adams, Noah Zinsmeister, Dan Robinson",
        year: 2020,
        publisher: "Uniswap Labs",
        url: "https://uniswap.org/whitepaper.pdf",
      },
      {
        title: "Uniswap v3 Core (whitepaper)",
        author: "Uniswap Labs",
        year: 2021,
        publisher: "Uniswap Labs",
        url: "https://uniswap.org/whitepaper-v3.pdf",
      },
      {
        title: "What Is DeFi? / Blockchain Oracles",
        author: "Chainlink Education Hub",
        year: 2024,
        publisher: "Chainlink Labs",
        url: "https://chain.link/education-hub/what-is-decentralized-finance-defi",
      },
      {
        title: "DeFi TVL y métricas por protocolo (datos en vivo)",
        author: "DefiLlama",
        year: 2026,
        publisher: "DefiLlama",
        url: "https://defillama.com/",
      },
      {
        title: "DeFi risks and the decentralisation illusion",
        author: "Sirio Aramonte, Wenqian Huang, Andreas Schrimpf",
        year: 2021,
        publisher: "BIS Quarterly Review",
        url: "https://www.bis.org/publications/defi-risks-and-decentralisation-illusion",
      },
      {
        title: "U.S. Treasury Sanctions Notorious Virtual Currency Mixer Tornado Cash",
        author: "U.S. Department of the Treasury (OFAC)",
        year: 2022,
        publisher: "U.S. Department of the Treasury",
        url: "https://home.treasury.gov/news/press-releases/jy0916",
      },
    ],
  },
  {
    slug: "tokenization",
    number: 6,
    title: "Tokenización",
    summary: "Llevar activos del mundo real a la cadena y qué se gana con ello.",
    duration: "3 h",
    points: 10,    sources:
      "A partir del Education Hub de Chainlink sobre RWA, el informe de McKinsey «From ripples to waves» (2024), datos de rwa.xyz (2026), el estándar EIP-3643 y publicaciones del BIS y de la MAS (Project Guardian).",
    overview: [
      "Tokenizar es representar el derecho sobre un activo —deuda, fondos, inmuebles, materias primas, arte— como un token en una blockchain, de modo que su emisión, transferencia y liquidación ocurran on-chain. La promesa: liquidación casi instantánea y atómica (entrega contra pago sin cámara de compensación), fraccionamiento, operativa 24/7, menos intermediarios y programabilidad (cupones o dividendos automáticos).",
      "El caso más maduro a 2026 es la deuda pública tokenizada y los fondos del mercado monetario: productos como BUIDL de BlackRock o los fondos de Franklin Templeton acumulan miles de millones on-chain, y plataformas de datos como rwa.xyz siguen su crecimiento. Le siguen el crédito privado, los repos intradía y pilotos de bonos por parte de bancos centrales y entidades (Project Guardian de la MAS de Singapur, entre otros).",
      "Técnicamente conviven dos mundos. Los NFT (ERC-721) sirven para activos únicos o certificados; para valores regulados se usan tokens con controles de identidad y transferencia incorporados, como el estándar EIP-3643 (T-REX), que solo permite mover el token entre carteras verificadas (KYC). La pieza crítica sigue siendo el vínculo legal: el token vale lo que valga el derecho exigible fuera de la cadena y el custodio o vehículo que lo respalda.",
      "No todo se beneficia de tokenizarse. Aporta valor cuando la liquidación y la conciliación son hoy lentas y caras, cuando el fraccionamiento abre mercado, o cuando la programabilidad elimina trabajo manual. Aporta poco si solo se añade una capa técnica sobre un proceso que ya funciona, o si la liquidez on-chain es insuficiente. Informes de McKinsey y del BIS coinciden en un despliegue gradual y por olas, no en una sustitución inmediata de la infraestructura de mercados.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "El fraccionamiento es la promesa económica más directa de la tokenización: bajar el ticket mínimo de un inmueble, una obra de arte o un tramo de crédito privado de cientos de miles de euros a unos pocos cientos amplía el universo de inversores posibles. Pero fraccionar no crea liquidez de la nada: que un token se pueda negociar 24/7 no significa que exista suficiente demanda real al otro lado cuando alguien quiere vender, así que muchos activos tokenizados siguen arrastrando el descuento de iliquidez propio del activo subyacente, solo que envuelto en una interfaz más líquida en apariencia. El otro efecto económico es la desintermediación parcial: agentes de transferencia, custodios y cámaras de compensación que hoy cobran por reconciliar registros en paralelo pierden parte de esa renta si la liquidación ocurre de forma atómica en un único libro compartido.",
      },
      {
        lens: "Legal",
        text: "Un token no es, por sí mismo, el derecho sobre el activo: lo es solo si existe una estructura legal —contrato, fideicomiso o sociedad vehículo (SPV)— que vincule jurídicamente a quien tiene el token con el activo real, y esa estructura sigue el derecho de propiedad y de sociedades de toda la vida, no una norma nueva creada por la blockchain. El UK Jurisdiction Taskforce ya estableció en 2019 que un criptoactivo puede ser objeto de propiedad reconocible legalmente, un paso necesario para que un token represente algo exigible en un tribunal. Da igual que el emisor lo llame «utility token»: si el instrumento subyacente es un valor negociable, se le aplican las normas de valores al completo (en la UE, potencialmente MiFID II en vez de MiCA). Y cuando el activo tokenizado cruza fronteras, surge una pregunta de derecho internacional privado nada trivial: qué jurisdicción rige la transmisión de la propiedad de un token cuyo emisor, cadena y tenedor están en tres países distintos.",
      },
      {
        lens: "Ingeniería",
        text: "El estándar EIP-3643 (T-REX) mueve el control de acceso de «fuera de la cadena» a dentro del propio contrato: un registro de identidades verificadas (KYC) se consulta en cada transferencia, así que el token en sí rechaza moverse a una cartera no autorizada, en vez de depender de que el exchange o el bróker apliquen el control por su cuenta. Para fondos tokenizados, el reto de ingeniería no es solo emitir el token sino mantener actualizado y fiable el valor liquidativo (NAV): alguien tiene que traer ese dato desde fuera de la cadena —normalmente mediante un oráculo— con la misma disciplina de agregación y resistencia a manipulación que un oráculo de precio de un token de mercado. Y como los activos tokenizados no siempre viven en una sola red, la interoperabilidad entre cadenas hereda el mismo riesgo de puente que ya aparece en DeFi: cada salto entre cadenas es un punto adicional de fallo.",
      },
      {
        lens: "Cypherpunk",
        text: "Aquí conviene ser honestos en vez de forzar el paralelismo: la tokenización de activos del mundo real es, en varios sentidos, lo contrario del programa cypherpunk original. Donde los cypherpunks querían eliminar intermediarios de confianza, tokenizar un bono o un inmueble exige reintroducirlos —un custodio, una SPV, un registro de identidad verificada— porque el activo real sigue existiendo fuera de la cadena y alguien tiene que responder legalmente por él. Lo que sí se conserva del ideario técnico es la propiedad de verificabilidad abierta: cualquiera puede comprobar on-chain quién tiene qué participación, sin depender de que un registrador se lo confirme por teléfono. Es un compromiso pragmático más que una victoria ideológica: las instituciones adoptan la velocidad de liquidación y la transparencia de blockchain, pero conservan —de hecho refuerzan— las estructuras de confianza legal que el cypherpunk original quería volver innecesarias.",
      },
      {
        lens: "Banca y finanzas",
        text: "El caso más maduro es la deuda pública y los fondos del mercado monetario tokenizados: el fondo BUIDL de BlackRock y los fondos de Franklin Templeton ya acumulan miles de millones on-chain, y JPMorgan liquida repos intradía por su plataforma Onyx/Kinexys entre grandes clientes institucionales. La banca reguladora distingue con cuidado entre esto y un criptoactivo sin respaldo: bajo el marco de Basilea, un activo tradicional tokenizado que cumple ciertos criterios de equivalencia económica con el activo original puede clasificarse como «Grupo 1» (tratamiento de capital normal, el mismo que su versión no tokenizada), muy distinto del 1250 % que exige un criptoactivo «Grupo 2b» como el ether sin envoltorio (módulo 3). Esa distinción regulatoria —tokenizar un activo tradicional bien estructurado no es lo mismo, a ojos de un supervisor bancario, que emitir un criptoactivo nuevo— es la que está permitiendo que la banca entre en este terreno con relativa comodidad.",
      },
    ],
    concepts: [
      {
        term: "RWA (Real-World Asset)",
        definition:
          "Activo del mundo real cuyo derecho económico se representa on-chain: bonos, fondos, crédito, inmuebles, materias primas.",
      },
      {
        term: "Liquidación atómica (DvP)",
        definition:
          "Entrega del activo y pago del efectivo ocurren en la misma transacción o no ocurren; elimina el riesgo de contraparte en la liquidación.",
      },
      {
        term: "Token permisionado (EIP-3643)",
        definition:
          "Token con reglas de transferencia y verificación de identidad on-chain, pensado para valores regulados: solo circula entre carteras autorizadas.",
      },
      {
        term: "Custodio / vehículo",
        definition:
          "Entidad que mantiene el activo real y responde legalmente frente al titular del token. Sin él, el token no representa nada exigible.",
      },
      {
        term: "Fraccionamiento",
        definition:
          "Dividir un activo indivisible o de alto valor en participaciones pequeñas y transferibles, ampliando el conjunto de inversores posibles.",
      },
    ],
    lessons: [
      {
        title: "Activos del mundo real (RWA)",
        content: [
          "Tokenizar un activo del mundo real (RWA, real-world asset) significa representar el derecho económico sobre algo que existe fuera de la blockchain —un bono, un inmueble, una factura por cobrar, oro físico— mediante un token cuya emisión, transferencia y liquidación ocurren on-chain. La promesa central es la liquidación atómica: entrega del activo (o del derecho sobre él) y pago del efectivo en la misma transacción, sin el desfase de días que exige hoy la liquidación de muchos mercados tradicionales, con el riesgo de contraparte que ese desfase conlleva.",
          "El proceso empieza siempre con una estructura legal, no con código: alguien tiene que crear una entidad —un fideicomiso, una sociedad vehículo (SPV)— que posea legalmente el activo real y emita tokens que representen una participación en ella. Sin esa capa legal, el token no es más que una entrada en una base de datos sin ningún derecho exigible detrás; con ella, el token hereda —y depende de— toda la solidez (o fragilidad) de la estructura legal y del custodio que la sostiene.",
          "El caso más maduro a día de hoy es la deuda pública a corto plazo y los fondos del mercado monetario tokenizados: fondos como BUIDL de BlackRock o los de Franklin Templeton acumulan miles de millones de dólares on-chain, siguiendo de cerca datos públicos de plataformas como rwa.xyz. Les siguen el crédito privado tokenizado, los repos intradía entre grandes instituciones, y pilotos de bonos soberanos y corporativos por parte de bancos centrales y entidades financieras en jurisdicciones como Singapur (Project Guardian) o Luxemburgo.",
        ],
      },
      {
        title: "NFTs más allá del arte",
        content: [
          "Un NFT (ERC-721 o ERC-1155 con supply de 1) certifica la propiedad de algo único e indivisible: el estándar no dice nada sobre qué representa ese «algo», solo que existe un identificador distinguible y un registro verificable de quién lo posee en cada momento. La ola de 2021 popularizó el arte digital y los coleccionables, pero la propiedad técnica de fondo —unicidad verificable y transferible sin intermediario— tiene aplicaciones mucho más allá.",
          "En tokenización de RWA, un NFT encaja de forma natural con activos que son, por naturaleza, únicos: un inmueble concreto, una obra de arte física con su certificado de autenticidad on-chain, una plaza de aparcamiento, un lote específico de una materia prima. A diferencia de un token fungible (ERC-20), donde cada unidad es intercambiable por cualquier otra, aquí cada token corresponde a un activo específico e individualizado, con sus propios metadatos y su propia cadena de custodia.",
          "También se usan como credenciales no transferibles (soulbound tokens, un concepto que popularizó Vitalik Buterin en 2022): certificados, títulos académicos o reputación on-chain que, a diferencia de un NFT coleccionable, están deliberadamente diseñados para no poder venderse ni transferirse, porque su valor depende precisamente de estar ligados a una identidad concreta —el mismo principio que sostiene, por ejemplo, un certificado de la SSBA Passport.",
        ],
      },
      {
        title: "Representación on-chain",
        content: [
          "Para activos únicos, ERC-721 es la elección natural. Pero cuando el activo tokenizado es un valor negociable —un bono, una participación en un fondo— sujeto a restricciones legales de a quién se le puede vender, un token ERC-20 o ERC-721 estándar es insuficiente: cualquiera podría transferirlo a cualquier dirección, sin ningún control de quién está autorizado a tenerlo. El estándar EIP-3643 (conocido como T-REX) resuelve esto integrando un registro de identidad verificada (KYC) directamente en la lógica de transferencia del contrato: antes de mover el token, el propio contrato consulta si tanto el emisor como el receptor están en la lista de carteras autorizadas, y rechaza la transferencia si no lo están.",
          "Esto traslada el control de acceso de «fuera de la cadena» (confiar en que el exchange o el bróker apliquen el filtro) a «dentro del protocolo» (el propio token se niega a moverse a una dirección no autorizada), lo que da a emisores y reguladores una garantía técnica mucho más fuerte de que un valor tokenizado solo circula entre partes verificadas, sin depender de que cada intermediario de la cadena de custodia haga bien su trabajo.",
          "El reto añadido es mantener sincronizado el estado on-chain con la realidad off-chain: el valor liquidativo de un fondo tokenizado, el estado legal de un inmueble, el cupón pendiente de un bono, son datos que existen fuera de la blockchain y que alguien tiene que traer de forma fiable —normalmente mediante un oráculo, con las mismas exigencias de agregación y resistencia a manipulación que un oráculo de precio de mercado (módulo 5)— para que el token siga representando con precisión lo que dice representar.",
        ],
      },
      {
        title: "Casos de uso reales",
        content: [
          "La deuda pública tokenizada es, hoy, el caso de uso con más volumen real: fondos que invierten en letras del Tesoro estadounidense a corto plazo y emiten participaciones on-chain, dando a instituciones acceso a un activo de bajísimo riesgo con liquidación casi instantánea entre wallets, en vez de los circuitos tradicionales de custodia y compensación. El crédito privado tokenizado —préstamos directos a empresas, gestionados y distribuidos como tokens— es la segunda categoría en crecimiento, aunque con mucha menos liquidez secundaria que la deuda pública.",
          "Los repos (operaciones de recompra) intradía entre bancos son otro caso consolidado: JPMorgan liquida por su plataforma Onyx (hoy integrada en Kinexys) miles de millones en repos entre grandes clientes institucionales, aprovechando la liquidación atómica para reducir el riesgo de contraparte de operaciones que tradicionalmente exigían coordinación manual entre las tesorerías de ambos bancos.",
          "No todo caso de uso tiene el mismo encaje: tokenizar aporta valor claro cuando la liquidación es hoy lenta y cara, cuando el fraccionamiento abre el activo a inversores que antes no podían acceder al ticket mínimo, o cuando la programabilidad automatiza tareas hoy manuales (pago de cupones, por ejemplo). Aporta poco cuando solo se añade una capa técnica sobre un proceso que ya funciona bien, o cuando la liquidez on-chain real es insuficiente para que la promesa de negociabilidad continua signifique algo en la práctica —la pregunta que cierra este módulo y que se retoma, con más profundidad de negocio, en el itinerario Negocio.",
        ],
      },
    ],
    outcomes: [
      "Describir el ciclo de vida de un activo tokenizado",
      "Valorar cuándo tokenizar aporta valor y cuándo no",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=ia1TBPFzh_M", source: "Telefónica", lang: "es" },
    ],
    bibliography: [
      {
        title: "Real World Assets (RWAs) Explained",
        author: "Chainlink Education Hub",
        year: 2024,
        publisher: "Chainlink Labs",
        url: "https://chain.link/education-hub/real-world-assets-rwa-explained",
      },
      {
        title: "From ripples to waves: The transformational power of tokenizing assets",
        author: "McKinsey & Company",
        year: 2024,
        publisher: "McKinsey Financial Services",
        url: "https://www.mckinsey.com/industries/financial-services/our-insights/from-ripples-to-waves-the-transformational-power-of-tokenizing-assets",
      },
      {
        title: "Tokenization of real-world assets (datos en vivo)",
        author: "RWA.xyz",
        year: 2026,
        publisher: "RWA.xyz",
        url: "https://app.rwa.xyz/",
      },
      {
        title: "ERC-3643: T-REX — Token for Regulated EXchanges",
        author: "ERC-3643 Association",
        year: 2021,
        publisher: "Ethereum Improvement Proposals",
        url: "https://eips.ethereum.org/EIPS/eip-3643",
      },
      {
        title: "Project Guardian",
        author: "Monetary Authority of Singapore (MAS)",
        year: 2023,
        publisher: "MAS",
        url: "https://www.mas.gov.sg/schemes-and-initiatives/project-guardian",
      },
      {
        title: "Legal Statement on Cryptoassets and Smart Contracts",
        author: "UK Jurisdiction Taskforce",
        year: 2019,
        publisher: "LawtechUK",
        url: "https://technation.io/wp-content/uploads/2019/11/6.6056_JO_Cryptocurrencies_Statement_FINAL_WEB_111119-1.pdf",
      },
      {
        title: "Cryptoasset exposures (SCO60) — Basel Framework",
        author: "Basel Committee on Banking Supervision",
        year: 2024,
        publisher: "Bank for International Settlements",
        url: "https://www.bis.org/committees/bcbs/basel-framework/standard/sco/60/inforce/2026-01-01/published/2024-11-27",
      },
    ],
  },
  {
    slug: "regulation",
    number: 7,
    title: "Regulación",
    summary: "El marco legal europeo: MiCA, AML y clasificación de tokens.",
    duration: "3 h",
    points: 10,    sources:
      "A partir del Reglamento (UE) 2023/1114 (MiCA) en EUR-Lex, las guías de ESMA y EBA, la guía del FATF sobre activos virtuales, y publicaciones de la CNMV, el Banco de España y el BCE (euro digital), actualizado a 2026.",
    overview: [
      "La Unión Europea fue la primera gran jurisdicción con un régimen integral para criptoactivos: el Reglamento (UE) 2023/1114, MiCA. Se aplica por fases —el título sobre stablecoins (ART y EMT) desde el 30 de junio de 2024 y el régimen de proveedores de servicios (CASP) desde el 30 de diciembre de 2024—, con periodos transitorios nacionales de hasta 18 meses. El último plazo se cerró el 1 de julio de 2026: desde entonces, la ESMA ha dejado claro que solo puede operar en la UE quien tenga la autorización MiCA concedida, no basta con haberla solicitado.",
      "MiCA clasifica los tokens en tres cajas: e-money tokens (EMT), referenciados a una única moneda oficial; asset-referenced tokens (ART), referenciados a una cesta o a otros activos; y «otros» criptoactivos, incluidos los utility tokens. Quedan fuera los instrumentos financieros (que siguen bajo MiFID II), los NFT genuinamente únicos y las finanzas totalmente descentralizadas, que la Comisión debe estudiar aparte. Emitir stablecoins exige autorización, reservas y límites; los CASP (custodia, negociación, asesoramiento, colocación…) necesitan licencia, gobernanza, capital y normas de conducta.",
      "En paralelo corre el marco antiblanqueo. El estándar del FATF —incluida la «travel rule», que obliga a transmitir datos de ordenante y beneficiario en las transferencias— se traslada en la UE mediante el nuevo paquete AML y el Reglamento de transferencias de fondos y criptoactivos (TFR), que desde 2025 exige identificar las operaciones también con carteras autoalojadas por encima de ciertos umbrales. La supervisión se centraliza en la nueva autoridad europea AMLA.",
      "En España, la CNMV y el Banco de España asumen la supervisión bajo MiCA y mantienen los registros previos de proveedores. Y en el frente del dinero público, el BCE avanza en el euro digital: tras la fase de preparación, la decisión final depende del marco legislativo de la UE; su diseño contempla límites de tenencia y privacidad reforzada para pagos de bajo importe. Para un jurista o un emprendedor, la lectura práctica es: identifica qué tipo de token emites, si prestas un servicio regulado, y qué obligaciones AML te aplican, antes de escribir una línea de código de producto.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Toda regulación es también una barrera de entrada, y MiCA no es una excepción: obtener y mantener una licencia de CASP exige capital mínimo, gobernanza, auditoría y funciones de cumplimiento permanentes, un coste fijo que un proyecto pequeño soporta peor que un actor ya capitalizado. Eso puede favorecer, sin buscarlo, una concentración del mercado en pocos proveedores grandes —el mismo patrón que se ha visto en banca tras cada ronda de regulación prudencial más estricta. A cambio, la claridad regulatoria amplía el mercado por el lado de la demanda: buena parte del capital institucional que se mantuvo al margen del sector esperaba precisamente un marco como MiCA antes de entrar. El pasaporte único europeo también reduce el arbitraje regulatorio que llevaba a muchos exchanges a domiciliarse donde las normas eran más laxas: dentro de la UE, una licencia obtenida en un Estado miembro ya sirve para operar en los 27.",
      },
      {
        lens: "Legal",
        text: "Más allá de qué regula MiCA, importa cómo se hace cumplir: la CNMV y el Banco de España tienen potestad sancionadora directa sobre los CASP españoles, con un régimen de infracciones que va de la multa administrativa a la retirada de la licencia, y MiCA obliga a que los Estados miembros prevean también responsabilidad penal para los casos más graves de abuso de mercado con criptoactivos. Conviene comparar esto con el modelo de EE. UU., mucho más fragmentado: allí un proveedor necesita licencias de transmisión de dinero estado por estado (money transmitter licenses) además de navegar la incertidumbre sobre si la SEC, la CFTC o ambas reclaman jurisdicción sobre un token concreto —el contraste ilustra el valor práctico de un régimen único como el europeo, aunque sea más exigente de entrada. Para el usuario, MiCA introduce además vías de reclamación: los CASP deben tener un procedimiento de gestión de quejas y responden frente al cliente por custodia negligente de sus activos.",
      },
      {
        lens: "Ingeniería",
        text: "Cumplir con la travel rule no es un trámite de papel, es un problema de ingeniería: hace falta un protocolo para que el VASP de origen transmita al de destino los datos del ordenante y beneficiario antes de o junto con la transacción, y estándares como el Travel Rule Protocol (TRP) o soluciones como Notabene existen precisamente para que proveedores distintos, con software distinto, puedan intercambiar esa información sin acoplarse directamente unos a otros. Herramientas de análisis on-chain (Chainalysis, TRM Labs) se han vuelto infraestructura de cumplimiento de facto: clasifican direcciones asociadas a sanciones o actividad ilícita y permiten a un exchange bloquear una transferencia antes de que ocurra. El reto de ingeniería sin resolver es la tensión con la privacidad: las pruebas de conocimiento cero (zero-knowledge) permiten demostrar que una dirección no está en una lista negra sin revelar cuál es —el llamado «zk-KYC»—, una vía técnica todavía inmadura para reconciliar cumplimiento normativo y minimización de datos.",
      },
      {
        lens: "Cypherpunk",
        text: "La travel rule y el escrutinio reforzado sobre carteras autoalojadas son, para buena parte de la cultura cypherpunk, exactamente el tipo de infraestructura de vigilancia contra la que se organizaron desde los años 90: exigir identificar a las dos partes de cada transferencia es lo opuesto a las transacciones no rastreables que perseguía el dinero electrónico de Chaum. Pero conviene no simplificar: el propio Eric Hughes escribió que «la privacidad es el poder de revelarse selectivamente al mundo», no el de ocultarse siempre y de todos —una postura más matizada que el anonimato absoluto, compatible en teoría con revelar información a quien tiene una razón legítima para pedirla (o a nadie, si la transacción no lo requiere). El desacuerdo real no es «privacidad sí o no», sino quién decide cuándo una transacción exige revelar algo y con qué garantías se usa esa información una vez revelada.",
      },
      {
        lens: "Banca y finanzas",
        text: "Antes de MiCA, muchos bancos europeos practicaban lo que el sector llama «debanking»: cerrar cuentas a exchanges y empresas cripto simplemente porque el riesgo regulatorio de tenerlos como clientes no compensaba, sin que hubiera una norma clara que definiera qué due diligence bastaba. Con CASP autorizados y supervisados, la EBA ha ido publicando guías sobre cómo una entidad de crédito debe evaluar el riesgo de un cliente que presta servicios de criptoactivos, lo que da a los bancos un marco objetivo en vez de la aversión al riesgo por defecto. La interacción con Basilea añade otra capa: un banco que directamente mantiene criptoactivos en su balance sufre el trato de capital más duro (Grupo 2b, módulo 3), pero prestar servicios bancarios ordinarios a un CASP licenciado bajo MiCA es un riesgo de cliente distinto y, en principio, gestionable con las herramientas de cumplimiento habituales de cualquier banco.",
      },
    ],
    concepts: [
      {
        term: "MiCA",
        definition:
          "Reglamento (UE) 2023/1114. Marco único para emisión de criptoactivos y prestación de servicios sobre ellos en los 27 Estados miembros.",
      },
      {
        term: "EMT / ART",
        definition:
          "E-money token: referenciado a una sola moneda oficial. Asset-referenced token: referenciado a una cesta de monedas, activos o cripto.",
      },
      {
        term: "CASP",
        definition:
          "Crypto-Asset Service Provider: entidad autorizada para custodiar, operar, colocar o asesorar sobre criptoactivos bajo MiCA.",
      },
      {
        term: "Travel rule",
        definition:
          "Obligación (FATF / Reglamento TFR de la UE) de transmitir identidad de ordenante y beneficiario en transferencias de criptoactivos.",
      },
      {
        term: "Euro digital",
        definition:
          "Propuesta de CBDC minorista del BCE: dinero de banco central de uso público, con límites de tenencia y privacidad reforzada en pagos pequeños.",
      },
    ],
    quote: {
      text: "Un marco armonizado a escala de la Unión es necesario para especificar un régimen concreto de los criptoactivos y los servicios relacionados que aún no están regulados por la legislación de servicios financieros.",
      author: "Reglamento (UE) 2023/1114 (MiCA)",
      source: "Considerandos, Diario Oficial de la Unión Europea (2023) — paráfrasis",
    },
    lessons: [
      {
        title: "MiCA en perspectiva",
        content: [
          "El Reglamento (UE) 2023/1114, conocido como MiCA (Markets in Crypto-Assets), convirtió a la Unión Europea en la primera gran jurisdicción del mundo con un régimen integral y armonizado para los criptoactivos, aplicable directamente en los 27 Estados miembros sin necesidad de trasponerlo país por país. Entró en vigor por fases: el título sobre stablecoins (asset-referenced tokens y e-money tokens) se aplica desde el 30 de junio de 2024, y el régimen general de proveedores de servicios de criptoactivos (CASP) desde el 30 de diciembre de 2024, con periodos transitorios nacionales que terminaron, en todos los Estados, el 1 de julio de 2026; la ESMA confirmó que no habría prórrogas y pidió a los proveedores sin licencia un cierre ordenado de su actividad.",
          "Antes de MiCA, cada país europeo tenía su propio mosaico de normas —o ninguna norma específica—, lo que obligaba a cualquier proveedor paneuropeo a navegar 27 regímenes distintos. MiCA sustituye ese mosaico por un pasaporte único: una licencia de CASP obtenida en un Estado miembro permite operar en toda la UE, siempre que se notifique la actividad transfronteriza a los reguladores de cada país donde se preste servicio.",
          "El reglamento deja fuera, de forma expresa, tres categorías: los instrumentos financieros ya cubiertos por MiFID II, los NFT genuinamente únicos y no fungibles (con matices, si se emiten en grandes colecciones fungibles de facto), y las finanzas totalmente descentralizadas sin ningún intermediario identificable, que quedan pendientes de un informe específico de la Comisión Europea sobre cómo regularlas en el futuro.",
        ],
      },
      {
        title: "AML / KYC",
        content: [
          "La prevención del blanqueo de capitales (AML, anti-money laundering) corre en paralelo a MiCA, no dentro de ella: el paquete AML de la UE, junto con el Reglamento (UE) 2023/1113 sobre información en las transferencias de fondos y criptoactivos —la Travel Rule europea—, exige que cada proveedor transmita al proveedor receptor los datos identificativos de ordenante y beneficiario en cualquier transferencia de criptoactivos, sin umbral mínimo de importe, algo mucho más estricto que el régimen aplicado tradicionalmente a las transferencias bancarias.",
          "Desde 2025, esta obligación se extiende también a las transferencias hacia o desde carteras autoalojadas (self-hosted wallets, no gestionadas por ningún proveedor) por encima de ciertos umbrales, exigiendo a los CASP una diligencia reforzada —verificar de algún modo quién controla esa cartera— antes de procesar la operación. La nueva Autoridad Europea contra el Blanqueo de Capitales (AMLA), con sede en Fráncfort, centraliza la supervisión de las entidades de mayor riesgo en toda la Unión, incluidos los CASP más grandes.",
          "En la práctica, cumplir con esto exige infraestructura técnica específica: protocolos como el Travel Rule Protocol (TRP) o soluciones como Notabene permiten que proveedores con sistemas distintos intercambien los datos exigidos de forma estandarizada, y herramientas de análisis on-chain (Chainalysis, TRM Labs) ayudan a evaluar el riesgo asociado a una dirección antes de procesar una operación —la KYC ya no termina en el alta del cliente, se extiende a cada transacción relevante que ese cliente realiza.",
        ],
      },
      {
        title: "Clasificación de tokens",
        content: [
          "MiCA divide los criptoactivos en tres categorías con regímenes muy distintos. Los e-money tokens (EMT) están referenciados a una única moneda oficial (un euro digital emitido por una empresa, por ejemplo) y se tratan de forma parecida al dinero electrónico tradicional, con reservas 1:1 y derecho de canje inmediato al valor nominal. Los asset-referenced tokens (ART) están referenciados a una cesta de monedas, materias primas u otros criptoactivos, y tienen un régimen de autorización más exigente por el riesgo sistémico potencial de una stablecoin multiactivo de uso masivo.",
          "La categoría residual, «otros criptoactivos», cubre todo lo que no encaja en las dos anteriores —incluidos Bitcoin y Ether, y la mayoría de los tokens de utilidad—, con obligaciones más ligeras centradas en la transparencia (el white paper) más que en el respaldo o la autorización previa del emisor. Clasificar correctamente un token nuevo exige responder, en orden: ¿está referenciado a un activo o a una moneda concreta? ¿es en sí mismo un instrumento financiero bajo MiFID II (participación en beneficios, derecho de voto societario)? Solo si la respuesta a ambas es no, se aplica el régimen general de MiCA para «otros criptoactivos».",
          "Emitir un ART o un EMT exige autorización previa, reservas segregadas y auditadas, y límites operativos (por ejemplo, topes al volumen de transacciones diarias para los EMT de uso masivo, pensados para proteger la política monetaria de la eurozona). Los proveedores de servicios —custodia, negociación, asesoramiento, colocación— necesitan, en cualquier caso, una licencia de CASP, con requisitos de capital mínimo, gobernanza y normas de conducta frente al cliente.",
        ],
      },
      {
        title: "Compliance en la práctica",
        content: [
          "Para una empresa que quiera operar bajo MiCA, el primer paso práctico es clasificar con precisión qué emite o qué servicio presta, porque de esa clasificación depende todo lo demás: el tipo de licencia, el capital mínimo exigido, y el contenido concreto del white paper. Un white paper de criptoactivos bajo MiCA no es un documento de marketing: tiene contenido tasado por el reglamento —descripción del proyecto, derechos y obligaciones asociados al token, riesgos, y, de forma distintiva frente a cualquier folleto de valores tradicional, el impacto ambiental del mecanismo de consenso usado.",
          "La CNMV y el Banco de España se reparten la supervisión en España: la CNMV vigila a los CASP y los emisores de «otros criptoactivos» y ART; el Banco de España, a los emisores de e-money tokens, en línea con su papel tradicional sobre el dinero electrónico. Ambos mantienen registros públicos de entidades autorizadas, y ambos tienen potestad sancionadora directa —desde la multa administrativa hasta la revocación de la licencia— si un CASP incumple sus obligaciones continuadas.",
          "Para el inversor particular en España, las obligaciones fiscales corren aparte de MiCA: las ganancias y pérdidas por operar con criptoactivos tributan en el IRPF como ganancia o pérdida patrimonial, y los saldos mantenidos en exchanges extranjeros por encima de ciertos umbrales se declaran en el modelo 721 de declaración informativa sobre monedas virtuales en el extranjero. Desde el 1 de enero de 2026 se aplica además la Directiva DAC8, que obliga a los proveedores de servicios de criptoactivos a informar a Hacienda de los datos y operaciones de sus clientes; su adaptación a los modelos españoles (172, 173 y el futuro 175) sigue en curso. El caso práctico con el que cierra este itinerario —trazar la hoja de ruta de licencia de un CASP y redactar el índice de un white paper conforme a MiCA— obliga a integrar estas tres piezas (clasificación, supervisión, fiscalidad) en un único plan de cumplimiento coherente.",
        ],
      },
    ],
    outcomes: [
      "Explicar qué regula MiCA y a quién afecta",
      "Clasificar un token según su naturaleza",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=PYGBInBPQPc", source: "CNMV · MERGE Madrid 2025", lang: "es" },
      { url: "https://www.youtube.com/watch?v=yDrXq8SmyVs", source: "Criptan", lang: "es" },
    ],
    bibliography: [
      {
        title:
          "Reglamento (UE) 2023/1114 relativo a los mercados de criptoactivos (MiCA)",
        author: "Parlamento Europeo y Consejo",
        year: 2023,
        publisher: "EUR-Lex, Diario Oficial de la UE",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R1114",
      },
      {
        title: "Markets in Crypto-Assets Regulation (MiCA) — página oficial",
        author: "ESMA",
        year: 2025,
        publisher: "European Securities and Markets Authority",
        url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica",
      },
      {
        title:
          "Updated Guidance for a Risk-Based Approach to Virtual Assets and VASPs",
        author: "FATF",
        year: 2021,
        publisher: "Financial Action Task Force",
        url: "https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html",
      },
      {
        title: "Criptoactivos y MiCA — información al inversor y registros",
        author: "CNMV",
        year: 2025,
        publisher: "Comisión Nacional del Mercado de Valores",
        url: "https://www.cnmv.es/portal/Inversor/Criptoactivos.aspx",
      },
      {
        title: "El euro digital — informes de situación",
        author: "Banco Central Europeo",
        year: 2026,
        publisher: "BCE",
        url: "https://www.ecb.europa.eu/euro/digital_euro/html/index.es.html",
      },
      {
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: 1993,
        publisher: "activism.net",
        url: "https://www.activism.net/cypherpunk/manifesto.html",
      },
      {
        title: "Cryptoasset exposures (SCO60) — Basel Framework",
        author: "Basel Committee on Banking Supervision",
        year: 2024,
        publisher: "Bank for International Settlements",
        url: "https://www.bis.org/committees/bcbs/basel-framework/standard/sco/60/inforce/2026-01-01/published/2024-11-27",
      },
    ],
  },
  {
    slug: "building",
    number: 8,
    title: "Construye tu dApp",
    summary:
      "Tu primer proyecto de principio a fin: entorno, contrato, tests y despliegue.",
    duration: "5 h",
    points: 20,    sources:
      "A partir del Foundry Book, los cursos Foundry Fundamentals y Blockchain Basics de Cyfrin Updraft, la documentación de Solidity, OpenZeppelin Wizard, Alchemy y SpeedRunEthereum.",
    overview: [
      "Construir cierra el círculo: los conceptos se fijan cuando despliegas algo que funciona. El flujo profesional mínimo es: entorno de desarrollo, contrato, pruebas, despliegue en una testnet y una pequeña interfaz. La cadena de herramientas más usada hoy es Foundry —forge para compilar y testear, cast para interactuar, anvil como nodo local—, por su velocidad y porque las pruebas se escriben en el propio Solidity.",
      "El contrato de partida habitual es un almacenamiento simple o un token ERC-20 partiendo de OpenZeppelin (o generado con el Wizard). A partir de ahí se añaden requisitos: control de acceso con Ownable o AccessControl, eventos para la interfaz, y quizá un precio externo vía un feed de Chainlink. La regla de oro: reutiliza librerías auditadas antes de escribir criptografía o lógica de contabilidad propia.",
      "Las pruebas no son opcional. Con forge test escribes pruebas unitarias, pruebas de fork contra el estado real de una red, y fuzzing —forge lanza cientos de entradas aleatorias para romper tus invariantes—. Mide la cobertura, prueba los caminos de error (revert), y añade pruebas de invariante para propiedades que deben cumplirse siempre (p. ej. «la suma de balances es igual al supply»).",
      "El despliegue va primero a una testnet (Sepolia u otra), con un script de forge, claves en variables de entorno nunca en el repositorio, y verificación del código fuente en el explorador para que sea auditable. La mini dApp puede ser una página que conecte la wallet y llame a dos o tres funciones. Al terminar tendrás un contrato verificado, sus pruebas y un frontend: material perfecto para tu SSBA Passport y para el portfolio.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Construir en una testnet antes que en mainnet no es solo prudencia técnica, es una decisión económica: cada intento fallido en mainnet cuesta gas real, así que la testnet convierte un error de miles de euros en uno gratuito. Reutilizar una librería auditada como OpenZeppelin en vez de escribir la lógica desde cero también es una decisión de coste: ahorra horas de desarrollo y, sobre todo, reduce el alcance (y el precio) de la auditoría externa que necesitarás antes de manejar fondos reales. Publicar el código en abierto tiene su propia lógica económica, aunque regales el trabajo: genera reputación verificable —un repositorio con actividad real vale como señal ante un empleador mucho más que una línea de currículo que nadie puede comprobar— y efectos de red si otros construyen encima. Por eso el resultado de este módulo, un contrato desplegado y verificado, funciona como un activo de portfolio literalmente imposible de falsificar: está en una cadena pública, con su historial completo a la vista.",
      },
      {
        lens: "Legal",
        text: "Desplegar a mainnet cruza una línea legal que muchos subestiman: un contrato que gestiona fondos de terceros —aunque sea un proyecto personal sin ánimo de lucro— puede encajar, según qué haga exactamente, en la definición de prestar un servicio regulado, con las obligaciones de CASP que eso implica en la UE. La licencia del código también importa más de lo que parece: publicar un repositorio en GitHub sin fichero de licencia no lo convierte en dominio público, sino en «todos los derechos reservados» por defecto; elegir MIT, GPL o Apache determina legalmente qué puede hacer otra persona con tu código. Y la verificación del código fuente en el explorador no es solo una buena práctica técnica: en una disputa o una auditoría posterior, es la prueba objetiva de qué lógica se desplegó realmente, frente a lo que el equipo dijo que haría en su documentación o en su marketing.",
      },
      {
        lens: "Ingeniería",
        text: "La disciplina de ingeniería no termina al desplegar: los equipos serios integran forge test en un pipeline de CI/CD (GitHub Actions, por ejemplo) para que ninguna línea de código llegue a producción sin pasar la suite de pruebas automáticamente, igual que en cualquier otro software crítico. Después del despliegue, herramientas de monitorización on-chain como Forta o OpenZeppelin Defender vigilan el contrato en tiempo real buscando patrones de transacción anómalos —una llamada inusual a una función sensible, un movimiento de fondos fuera de lo normal— porque ninguna auditoría, por buena que sea, garantiza que no aparecerá un vector de ataque nuevo después del lanzamiento. La decisión entre desplegar un contrato inmutable o con un patrón de proxy actualizable se toma precisamente en esta fase: inmutable da más garantías a los usuarios de que las reglas no cambiarán; actualizable da margen para corregir errores, al precio de introducir una clave de administración que alguien debe custodiar con cuidado.",
      },
      {
        lens: "Cypherpunk",
        text: "«No confíes, verifica» deja de ser un eslogan en el momento exacto de este módulo en que verificas el código fuente en el explorador: a partir de ahí, nadie tiene que creer tu palabra sobre qué hace el contrato, porque cualquiera puede comprobar que el bytecode desplegado corresponde exactamente al código publicado. Y desplegar en mainnet es, en sí mismo, un acto con una carga cypherpunk directa: no hace falta pedirle permiso a ninguna plataforma, superar la revisión de una App Store o convencer a un departamento de cumplimiento de un banco para publicar algo que mueva valor real —basta con pagar el gas. Es la versión más literal de «los cypherpunks escriben código» que verás en toda la Academy: no es una metáfora, es exactamente lo que vas a hacer en este módulo.",
      },
      {
        lens: "Banca y finanzas",
        text: "Este mismo stack —Solidity, Foundry, testnets antes de producción— es hoy una habilidad que la banca contrata directamente: equipos de innovación de grandes entidades construyen sobre variantes permisionadas de Ethereum (Hyperledger Besu, Quorum) usando en gran medida las mismas herramientas y el mismo flujo de trabajo que se enseña aquí, solo que en una red privada entre bancos en vez de en mainnet pública. La disciplina de «primero testnet, luego producción» que se enseña en este módulo es, de hecho, más estricta todavía en un banco: cualquier cambio en un sistema que mueve dinero real pasa por entornos de prueba y controles de cambio antes de tocar producción, así que dominar ese flujo de trabajo aquí es una preparación directa para trabajar en equipos de tecnología financiera, dentro o fuera de una entidad tradicional.",
      },
    ],
    concepts: [
      {
        term: "Foundry (forge / cast / anvil)",
        definition:
          "Toolkit en Rust para desarrollo en EVM: compilar y testear en Solidity (forge), llamar contratos (cast) y correr un nodo local (anvil).",
      },
      {
        term: "Testnet",
        definition:
          "Red de pruebas con ether sin valor (Sepolia, etc.) para desplegar y probar antes de pasar a mainnet.",
      },
      {
        term: "Fuzzing / pruebas de invariante",
        definition:
          "Generación automática de entradas aleatorias para violar propiedades del contrato; las invariantes son reglas que deben cumplirse en todo estado.",
      },
      {
        term: "Verificación de código fuente",
        definition:
          "Publicar en el explorador (Etherscan, etc.) el código que corresponde al bytecode desplegado, para que cualquiera pueda auditarlo.",
      },
      {
        term: "Gestión de claves",
        definition:
          "Las claves privadas y las API keys van en variables de entorno o en un keystore cifrado, nunca en el código ni en el control de versiones.",
      },
    ],
    lessons: [
      {
        title: "Entorno de desarrollo con Foundry",
        content: [
          "Foundry, desarrollado originalmente por el equipo de Paradigm, se ha convertido en la cadena de herramientas de referencia para desarrollo en la EVM, por delante de alternativas basadas en JavaScript como Hardhat, sobre todo por su velocidad —está escrito en Rust— y porque permite escribir las pruebas directamente en Solidity, el mismo lenguaje del contrato, en vez de en un lenguaje distinto. Se instala con foundryup y se organiza en tres herramientas: forge para compilar y testear, cast para interactuar con contratos y con la red desde la línea de comandos, y anvil para levantar un nodo local instantáneo donde probar sin gastar ni un gas real.",
          "Un proyecto de Foundry se inicializa con forge init, que crea la estructura estándar: src/ para los contratos, test/ para las pruebas, script/ para los scripts de despliegue, y un fichero foundry.toml de configuración. Las dependencias externas —por ejemplo, la librería de contratos de OpenZeppelin— se instalan como submódulos de git con forge install, no mediante un gestor de paquetes tipo npm, una particularidad del ecosistema Solidity que conviene interiorizar desde el principio.",
          "Antes de escribir una sola línea de contrato, vale la pena configurar el entorno completo: una cuenta en un proveedor de nodos RPC (Alchemy o Infura, para no tener que correr un nodo completo propio), una cuenta en una testnet como Sepolia con ETH de prueba (disponible gratis en faucets), y las variables de entorno —incluida cualquier clave privada— en un fichero .env que nunca se sube al repositorio. Ese último detalle, aunque parezca menor, es la causa de más incidentes de seguridad de los que cabría esperar.",
        ],
      },
      {
        title: "Tu primer contrato",
        content: [
          "El punto de partida más habitual es un token ERC-20 simple o un contrato de almacenamiento básico, construido a partir de las librerías de OpenZeppelin en vez de escribir la lógica de token desde cero —reutilizar código auditado y usado por miles de proyectos reduce drásticamente la superficie de error frente a reinventar algo tan sensible como la lógica de transferencias y saldos. El OpenZeppelin Wizard (una herramienta web) permite generar el esqueleto de un contrato ERC-20, ERC-721 o de gobernanza con las opciones marcadas (pausable, con control de acceso, con límite de emisión) sin escribir una línea a mano.",
          "A partir de ese esqueleto, añadir funcionalidad significa componer patrones ya probados: control de acceso con Ownable (una única dirección con privilegios especiales) o AccessControl (varios roles distintos, más flexible para un equipo), eventos para que una interfaz web pueda reaccionar a lo que pasa en el contrato sin sondear constantemente su estado, y, si el contrato necesita un dato externo —el precio de un activo, por ejemplo—, un feed de datos de Chainlink en vez de confiar en una fuente centralizada.",
          "La regla de oro en esta fase es resistir la tentación de escribir criptografía o lógica de contabilidad propia cuando ya existe una versión auditada y ampliamente probada: cada línea de código nueva que escribes es, potencialmente, una línea con un bug que nadie ha encontrado todavía. El objetivo de este primer contrato no es la originalidad, es entender bien cómo encajan las piezas que ya existen.",
        ],
      },
      {
        title: "Tests y despliegue",
        content: [
          "Con forge test se ejecutan tres tipos de prueba con la misma herramienta. Las pruebas unitarias verifican el comportamiento de una función concreta ante entradas conocidas. Las pruebas de fork ejecutan el contrato contra una copia del estado real de una red —mainnet o una testnet— en un momento dado, útiles para comprobar que la integración con un protocolo externo (un oráculo, un DEX) funciona de verdad, no solo en un entorno simulado. Y el fuzzing lanza automáticamente cientos o miles de entradas aleatorias contra una función para intentar romper las invariantes que se supone que debe cumplir siempre —por ejemplo, «la suma de todos los saldos nunca puede superar el supply total»—, encontrando casos límite que nadie habría pensado a probar a mano.",
          "Medir la cobertura de las pruebas (forge coverage) muestra qué porcentaje de las líneas y ramas del contrato se ejecutan realmente en la suite de tests, pero un porcentaje alto no garantiza calidad —conviene probar explícitamente los caminos de error (que una función revierta cuando debe revertir, no solo que funcione cuando todo va bien) y, para los contratos que gestionarán fondos reales, escribir pruebas de invariante que verifiquen propiedades del sistema completo, no solo de funciones aisladas.",
          "El despliegue se automatiza con un script de Foundry (forge script), que primero se ejecuta contra una testnet como Sepolia usando ETH de prueba, nunca directamente contra mainnet. Tras confirmar que todo funciona como se espera, el mismo script —cambiando solo la red de destino y usando ahora fondos reales— despliega a mainnet, y el paso final es verificar el código fuente en el explorador de bloques (Etherscan o equivalente) para que cualquiera pueda comprobar que el bytecode desplegado corresponde exactamente al código publicado.",
        ],
      },
      {
        title: "Publica una mini dApp",
        content: [
          "Una dApp mínima necesita, del lado del frontend, una librería que conecte con la wallet del usuario (Wagmi o Viem son las más usadas en el ecosistema actual, sobre una base de React) y le pida que firme las transacciones o los mensajes que la aplicación necesita, sin que la aplicación tenga acceso directo a ninguna clave privada en ningún momento —toda la firma ocurre dentro de la wallet del usuario (MetaMask, Rabby, o una wallet de contrato inteligente), no en el código de la web.",
          "La interfaz mínima viable conecta la wallet, muestra el estado relevante del contrato leyéndolo directamente de la blockchain (por ejemplo, el saldo del usuario o si una función está disponible), y permite llamar a dos o tres funciones del contrato desde botones normales, mostrando el estado de la transacción mientras se confirma en la red. No hace falta más que esto para demostrar el ciclo completo: leer estado, escribir una transacción, ver el resultado reflejado en la interfaz.",
          "Al terminar este módulo tienes tres piezas que, juntas, funcionan como una credencial verificable: un contrato desplegado y verificado en una testnet (o en mainnet, si has llegado hasta ahí), su suite de pruebas visible en el repositorio, y un frontend funcional que lo usa. Es exactamente el tipo de material que un reclutador técnico puede revisar por sí mismo en minutos —código real, no una descripción en un CV— y el contenido natural para tu primer proyecto en el SSBA Passport y en Labs (módulo de Build).",
        ],
      },
    ],
    outcomes: [
      "Montar un entorno de desarrollo funcional",
      "Desplegar y probar un contrato en una testnet",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=-1GB6m39-rM", source: "Cyfrin Updraft", lang: "en" },
    ],
    bibliography: [
      {
        title: "Foundry Book — Documentación oficial",
        author: "Foundry / Paradigm",
        year: 2025,
        publisher: "getfoundry.sh",
        url: "https://book.getfoundry.sh/",
      },
      {
        title: "Foundry Fundamentals (curso gratuito)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/foundry",
      },
      {
        title: "OpenZeppelin Contracts Wizard",
        author: "OpenZeppelin",
        year: 2025,
        publisher: "OpenZeppelin",
        url: "https://wizard.openzeppelin.com/",
      },
      {
        title: "SpeedRunEthereum — retos de desarrollo",
        author: "BuidlGuidl",
        year: 2025,
        publisher: "BuidlGuidl",
        url: "https://speedrunethereum.com/",
      },
      {
        title: "Data Feeds — Documentación para desarrolladores",
        author: "Chainlink",
        year: 2025,
        publisher: "Chainlink Labs",
        url: "https://docs.chain.link/data-feeds",
      },
      {
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: 1993,
        publisher: "activism.net",
        url: "https://www.activism.net/cypherpunk/manifesto.html",
      },
    ],
  },
];

const baseTracks: BaseTrack[] = [
  {
    slug: "developer",
    title: "Desarrollo",
    tagline: "De Solidity a la seguridad de contratos.",
    sources:
      "A partir de la documentación de Solidity y del Foundry Book, los cursos avanzados de Cyfrin Updraft (Advanced Foundry, Smart Contract Security, Assembly & Formal Verification), «Building Secure Contracts» de Trail of Bits, el material de Secureum y las buenas prácticas de ConsenSys Diligence.",
    overview: [
      "El itinerario Desarrollo parte de que ya sabes leer un contrato y monta encima la práctica profesional: escribir Solidity idiomático, probarlo de forma exhaustiva y pensar como quien va a intentar romperlo. No es «aprender otro lenguaje», es adquirir el criterio de ingeniería que exige un entorno donde cada bug es dinero y el código es público e inmutable.",
      "En Solidity se trabaja el modelo de almacenamiento (slots, packing, mappings), el control de acceso, los patrones de actualización con proxies, el manejo de errores con custom errors y la optimización de gas cuando de verdad importa. La cadena de herramientas es Foundry: pruebas unitarias y de fork en el propio Solidity, fuzzing para bombardear las funciones con entradas aleatorias y, sobre todo, pruebas de invariante que verifican propiedades que deben cumplirse en cualquier estado del sistema.",
      "La parte de DeFi es de integración: componer con protocolos existentes (swaps, préstamos, oráculos), entender sus supuestos y no romperlos. Aquí se aprende a leer el código de terceros, a modelar cómo interactúan varios contratos y a detectar dependencias peligrosas —un oráculo manipulable, un token con hooks, una función de rescate con permisos amplios.",
      "Security es el hilo que recorre todo el itinerario. Se estudian las familias de vulnerabilidades (reentrancy, errores de control de acceso, manipulación de precio, ataques de préstamo relámpago, problemas de redondeo), el análisis estático con Slither, las nociones de verificación formal y una metodología de revisión. Los retos prácticos —Ethernaut, Damn Vulnerable DeFi— y las competiciones de auditoría (CodeHawks) convierten la teoría en reflejo.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "La seguridad de un contrato es, en el fondo, una decisión de asignación de recursos: el coste de una auditoría seria (miles a decenas de miles de euros) es casi siempre una fracción minúscula de lo que cuesta un hackeo (los mayores superan los cien millones de dólares), y aun así muchos proyectos siguen lanzando sin auditar. Immunefi ha convertido la caza de vulnerabilidades en un mercado con precio: más de 190.000 millones de dólares en fondos protegidos bajo programas de recompensa, con el mayor pago individual registrado en 10 millones de dólares por un solo hallazgo en Wormhole —una forma de precio de mercado para el riesgo de seguridad, fijado por lo que le costaría al atacante encontrarlo primero. Las aseguradoras del sector (Nexus Mutual y similares) exigen auditoría previa como condición para asegurar un protocolo, una forma de regulación privada impuesta por el propio mercado de capital, no por un regulador.",
      },
      {
        lens: "Legal",
        text: "Que una auditora dé el visto bueno a un contrato no la convierte en garante legal si luego hay un hackeo: casi todos los informes de auditoría incluyen una cláusula explícita de exención de responsabilidad, y la jurisprudencia sobre si un usuario perjudicado puede reclamar a la firma auditora es todavía escasa. Cazar recompensas también tiene una zona gris legal: explotar una vulnerabilidad real, aunque sea para reportarla de buena fe, puede constituir en teoría un acceso no autorizado a un sistema informático. Por eso ha surgido el Whitehat Safe Harbor Agreement de Security Alliance (SEAL): un protocolo lo adopta on-chain y da permiso legal previo a cualquier hacker ético para intervenir durante un ataque activo y rescatar fondos, a cambio de devolver lo recuperado en 72 horas por una recompensa pactada —una solución de mercado a un problema que la ley penal tradicional no resuelve bien.",
      },
      {
        lens: "Ingeniería",
        text: "Pasar los tests no es lo mismo que tener buenos tests: el mutation testing inyecta pequeños errores deliberados en el contrato y comprueba si la suite de pruebas los detecta, revelando huecos de cobertura que un simple porcentaje de líneas cubiertas no muestra. La verificación formal sigue siendo minoritaria en la práctica a pesar de sus garantías superiores, porque exige especificar matemáticamente qué debe cumplir el contrato —una habilidad escasa y cara— y no escala bien a sistemas grandes con muchas interacciones. Las competiciones de auditoría al estilo CodeHawks distribuyen la revisión entre decenas de investigadores en paralelo que compiten por encontrar el mismo fallo, una alternativa de «sabiduría de la multitud» a la auditoría tradicional de una sola firma, con sus propios problemas de duplicación e incentivos a reportar hallazgos de baja calidad en volumen.",
      },
      {
        lens: "Cypherpunk",
        text: "La ética de la divulgación responsable en seguridad tradicional —reportar en privado, dar tiempo a corregir, publicar después— choca en cripto con un argumento distinto: si el código es la ley y el contrato permite una acción, ¿es «robar» ejecutarla, o simplemente actuar dentro de las reglas que el propio sistema definió? El hacker de The DAO en 2016 defendió su actuación exactamente en esos términos. La comunidad de seguridad Web3 se ha decantado en la práctica por el disclosure responsable y el safe harbor —recuperar fondos y devolverlos a cambio de una recompensa, no quedárselos— pero el debate filosófico de fondo, sobre si «el código es la ley» debe primar siempre sobre la intención de las partes, sigue sin cerrarse del todo, y es el mismo desacuerdo que ya vimos en el fork de The DAO.",
      },
      {
        lens: "Banca y finanzas",
        text: "Antes de que un banco o un family office asigne tesorería a un protocolo DeFi, su equipo de riesgos hace, en esencia, el mismo trabajo que un auditor de CodeHawks: revisar el código, las claves de administración, el historial de incidentes y la cobertura de seguros del protocolo. Firmas de rating de riesgo on-chain como RiskDAO o Chaos Labs han surgido específicamente para dar a inversores institucionales una puntuación de riesgo estandarizada, jugando el papel que las agencias de rating crediticio juegan en la banca tradicional pero aplicado a smart contracts. Es la señal más clara de que la seguridad técnica dejó de ser un tema solo de desarrolladores: se ha convertido en un input directo de la decisión de asignación de capital institucional.",
      },
    ],
    concepts: [
      {
        term: "Storage layout",
        definition:
          "Cómo Solidity coloca las variables de estado en slots de 32 bytes. Entenderlo es clave para el gas, para los proxies y para no corromper datos.",
      },
      {
        term: "Prueba de invariante",
        definition:
          "Test que define una propiedad que debe cumplirse siempre (p. ej. «la suma de balances = totalSupply») y deja que el fuzzer intente violarla con secuencias aleatorias de llamadas.",
      },
      {
        term: "Análisis estático (Slither)",
        definition:
          "Herramienta que inspecciona el código sin ejecutarlo para señalar patrones peligrosos: reentrancy, variables sin inicializar, envíos sin comprobar…",
      },
      {
        term: "Verificación formal",
        definition:
          "Demostrar matemáticamente que el contrato cumple una especificación para todas las entradas posibles, no solo para los casos probados.",
      },
      {
        term: "Checks-Effects-Interactions",
        definition:
          "Patrón que ordena una función: primero validar, luego actualizar el estado, y solo al final llamar a contratos externos. Neutraliza la reentrancy.",
      },
      {
        term: "Proxy / upgradeability",
        definition:
          "Separar almacenamiento (proxy) y lógica (implementación) para poder actualizar; añade complejidad, colisiones de slots y superficie de ataque.",
      },
    ],
    quote: {
      text: "Las herramientas automáticas encuentran una fracción de los fallos; no hay sustituto para una revisión manual minuciosa hecha por alguien que entiende la intención del sistema.",
      author: "Trail of Bits",
      source: "Building Secure Contracts — guía de auditoría (paráfrasis)",
    },
    stages: [
      {
        title: "Solidity",
        detail: "Almacenamiento, control de acceso, errores, gas y patrones de contrato.",
        content: [
          "A nivel avanzado, Solidity exige entender cómo se organiza realmente el almacenamiento: las variables de estado se colocan en slots de 32 bytes de forma secuencial, y variables más pequeñas que un slot (un uint8, un bool) pueden empaquetarse juntas en el mismo slot si se declaran de forma contigua, ahorrando gas en cada lectura o escritura. Entender el storage layout no es un detalle académico: es imprescindible para diseñar patrones de proxy sin colisiones de slots entre la lógica y el almacenamiento, y para auditar cualquier contrato con upgradeability.",
          "El control de acceso serio va más allá de un simple Ownable: AccessControl de OpenZeppelin permite definir roles granulares (quién puede pausar, quién puede acuñar tokens, quién puede cambiar parámetros de riesgo) con sus propias jerarquías de administración, y en sistemas críticos conviene combinarlo con un time-lock que obligue a esperar un periodo fijo entre que se propone un cambio y que se ejecuta, dando a los usuarios tiempo de reacción si detectan algo sospechoso.",
          "Los custom errors (frente a los require con string tradicionales) no son solo más baratos en gas: permiten adjuntar datos estructurados al error (qué valor se esperaba, cuál se recibió), lo que hace mucho más fácil depurar un fallo desde el frontend o desde un script de monitorización. Y en optimización de gas, patrones como cachear en memoria una variable de storage que se lee varias veces en la misma función, o usar unchecked{} en operaciones aritméticas donde el desbordamiento es matemáticamente imposible, son técnicas habituales en código de producción de alto rendimiento.",
        ],
      },
      {
        title: "Foundry",
        detail: "Tests unitarios y de fork, fuzzing, invariantes y scripting de despliegue.",
        content: [
          "Más allá de las pruebas unitarias básicas, el fuzzing de Foundry se puede configurar con precisión: cuántas ejecuciones aleatorias lanzar por test, qué rangos de valores son válidos para cada parámetro, y qué «handlers» (contratos auxiliares que simulan actores externos llamando al sistema de formas variadas) exponer al fuzzer para que explore secuencias de llamadas realistas, no solo valores aislados.",
          "Las pruebas de invariante llevan esto un paso más allá: en vez de probar una función a la vez, el fuzzer ejecuta secuencias largas y aleatorias de llamadas a múltiples funciones del sistema, comprobando después de cada una que una propiedad global sigue cumpliéndose —por ejemplo, que la suma de todos los balances internos coincide siempre con el balance real de tokens que tiene el contrato—. Encontrar una secuencia de llamadas, por rara que sea, que rompa esa invariante es exactamente el tipo de fallo que una prueba unitaria normal nunca encontraría.",
          "Las pruebas de fork ejecutan contra una copia real del estado de mainnet o de una testnet en un bloque concreto, lo que permite probar la integración con protocolos externos ya desplegados —un oráculo de Chainlink, un pool de Uniswap— sin necesidad de desplegar versiones de mentira de esos protocolos. Combinado con forge snapshot (que registra el consumo de gas de cada test para detectar regresiones de eficiencia) y con un pipeline de CI que ejecuta toda la suite en cada commit, este es el flujo de trabajo que usan los equipos de auditoría y de desarrollo más serios del sector.",
        ],
      },
      {
        title: "DeFi",
        detail: "Componer con swaps, préstamos y oráculos sin romper sus supuestos.",
        content: [
          "Integrar con un protocolo DeFi existente —hacer un swap en un AMM, pedir prestado contra un colateral, leer un precio de un oráculo— exige entender no solo su interfaz pública, sino los supuestos implícitos bajo los que fue diseñado: qué pasa si el precio se mueve entre que consultas el oráculo y que ejecutas tu operación (slippage y protección con un mínimo de salida aceptable), o qué pasa si el protocolo con el que integras se pausa a mitad de tu propia transacción.",
          "Leer el código de terceros con ojo crítico es una habilidad distinta a escribir el propio: hay que identificar qué funciones son de solo lectura (view) frente a las que modifican estado, qué eventos emite el contrato para poder reaccionar desde fuera, y qué dependencias externas tiene —si depende de un solo oráculo, si tiene una multisig con capacidad de pausa, si su lógica de actualización podría cambiar el comportamiento que estás asumiendo hoy.",
          "El riesgo de composabilidad es real y bidireccional: un contrato propio que llama a un protocolo externo hereda cualquier vulnerabilidad de ese protocolo, y viceversa, si tu contrato tiene un fallo, cualquier otro que dependa de él también queda expuesto. Modelar estas dependencias explícitamente —qué pasa si protocolo X falla, se pausa o cambia de comportamiento— es parte del trabajo de diseño, no un extra opcional una vez que el sistema ya está en producción.",
        ],
      },
      {
        title: "Seguridad",
        detail: "Familias de vulnerabilidades, Slither, verificación formal y metodología de revisión.",
        content: [
          "Una metodología de revisión seria empieza por entender la superficie de ataque completa antes de mirar una sola línea de código: qué activos gestiona el contrato, quién puede llamar a qué funciones, qué dependencias externas tiene. A partir de ahí se revisan sistemáticamente las familias de vulnerabilidades conocidas —reentrancy, control de acceso, manipulación de oráculos, problemas de redondeo en operaciones aritméticas, ataques de préstamo relámpago— contrastando cada una contra el código real, no de memoria.",
          "Slither, la herramienta de análisis estático de Trail of Bits, examina el código sin ejecutarlo y señala automáticamente patrones peligrosos conocidos: variables de storage sin inicializar, llamadas externas antes de actualizar el estado, funciones sin protección de reentrancy. Es rápido y detecta una fracción real de los problemas, pero no sustituye la revisión manual: entiende patrones sintácticos, no la intención de negocio del contrato ni si la lógica económica tiene sentido.",
          "La verificación formal —con herramientas como Certora o el K framework— demuestra matemáticamente que un contrato cumple una especificación para todas las entradas posibles, el nivel de garantía más alto disponible, aunque exige especificar con precisión qué debe cumplirse (una habilidad escasa) y no escala bien a sistemas grandes con muchas interacciones. Los retos prácticos —Ethernaut, Damn Vulnerable DeFi— y las competiciones de auditoría como CodeHawks son donde toda esta teoría se convierte en reflejo: identificar el vector de ataque en minutos, no en días, porque ya has visto ese patrón antes en un contexto distinto.",
        ],
      },
    ],
    outcomes: [
      "Escribir y probar un protocolo con tests de invariante y fuzzing",
      "Auditar un contrato mediano e identificar sus vectores de ataque",
      "Integrar con protocolos DeFi existentes evaluando sus dependencias",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=f6sKG7VpWzI", source: "Cyfrin Updraft", lang: "en" },
      { url: "https://www.youtube.com/watch?v=ylP44hSbI1o", source: "Chainlink", lang: "en" },
    ],
    bibliography: [
      {
        title: "Solidity — Documentación oficial",
        author: "Solidity Team",
        year: 2025,
        publisher: "Ethereum Foundation",
        url: "https://docs.soliditylang.org/",
      },
      {
        title: "Foundry Book",
        author: "Foundry / Paradigm",
        year: 2025,
        publisher: "getfoundry.sh",
        url: "https://book.getfoundry.sh/",
      },
      {
        title: "Advanced Foundry / Smart Contract Security (cursos gratuitos)",
        author: "Cyfrin Updraft",
        year: 2025,
        publisher: "Cyfrin",
        url: "https://updraft.cyfrin.io/courses/security",
      },
      {
        title: "Building Secure Contracts",
        author: "Trail of Bits",
        year: 2025,
        publisher: "Trail of Bits",
        url: "https://secure-contracts.com/",
      },
      {
        title: "Smart Contract Best Practices",
        author: "ConsenSys Diligence",
        year: 2024,
        publisher: "ConsenSys",
        url: "https://consensys.github.io/smart-contract-best-practices/",
      },
      {
        title: "Ethernaut · Damn Vulnerable DeFi (retos)",
        author: "OpenZeppelin · @tinchoabbate",
        year: 2025,
        publisher: "OpenZeppelin / DVDeFi",
        url: "https://ethernaut.openzeppelin.com/",
      },
      {
        title: "Immunefi — plataforma de bug bounties Web3",
        author: "Immunefi",
        year: 2026,
        publisher: "Immunefi",
        url: "https://immunefi.com/",
      },
      {
        title: "Whitehat Safe Harbor Agreement",
        author: "Security Alliance (SEAL)",
        year: 2024,
        publisher: "securityalliance.org",
        url: "https://securityalliance.org/our-work/safe-harbor",
      },
    ],
  },
  {
    slug: "defi",
    title: "DeFi",
    tagline: "Diseñar y evaluar mercados descentralizados.",
    sources:
      "A partir de la especialización «Decentralized Finance» de Campbell Harvey (Duke) y su libro «DeFi and the Future of Finance», los whitepapers de Uniswap v3 y Curve StableSwap, la documentación técnica de Aave v3, el paper «Flash Boys 2.0» sobre MEV, el Education Hub de Chainlink y datos de DefiLlama (2026).",
    overview: [
      "El itinerario DeFi profundiza en las primitivas que en Fundamentals solo se presentan. El objetivo doble: entender cómo está construido cada bloque —para poder diseñarlo o integrarlo— y saber evaluar un protocolo antes de confiarle capital o de construir encima.",
      "En AMMs se estudia la matemática de las curvas: producto constante (x·y = k) y su relación con la pérdida impermanente, liquidez concentrada de Uniswap v3 y la invariante StableSwap de Curve, optimizada para activos que deberían cotizar a la par. En lending se analizan los modelos de tipo de interés por utilización, el health factor, el incentivo de liquidación, y modos como aislamiento o e-mode que ajustan el riesgo por activo.",
      "Las stablecoins se clasifican por su mecanismo: respaldo fiat con reservas auditadas, posición de deuda colateralizada on-chain (CDP) con módulos de estabilidad, y diseños algorítmicos o delta-neutrales —con el recordatorio permanente del colapso de UST en 2022—. Se discute qué hace que un peg aguante y qué lo rompe.",
      "El módulo de riesgo es el más importante y el que más se descuida: manipulación de oráculos, ataques con préstamos relámpago, MEV y su impacto en el usuario, riesgo de gobernanza, riesgo de puentes entre cadenas y contagio por composabilidad. Se practica con un marco de evaluación: calidad del TVL, auditorías y su alcance, dependencias externas, control de las claves de administración y capacidad de pausa.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Elegir la curva de un AMM es, en el fondo, apostar por cómo se comportarán los precios de los activos del pool: el producto constante (x·y=k) asume que el precio puede moverse en cualquier dirección con la misma facilidad, mientras que StableSwap concentra la liquidez donde se espera que coticen activos que deberían valer casi lo mismo. La pérdida impermanente, vista con ojos de finanzas cuantitativas, es el coste de una posición que se parece a haber vendido volatilidad: el proveedor de liquidez gana comisiones mientras el precio se mueve poco (como quien cobra la prima de una opción) y pierde frente a simplemente mantener los activos cuando el precio se mueve mucho en una dirección. Las curvas de tipo de interés por utilización en los protocolos de préstamo son, de hecho, un mecanismo de mercado que fija el precio del dinero sin ningún comité: cuando se presta mucho respecto a lo depositado, el tipo sube solo, atrayendo más depósitos y desincentivando más préstamo, hasta que el sistema vuelve a un equilibrio.",
      },
      {
        lens: "Legal",
        text: "Diseñar un protocolo DeFi es también diseñar su estructura legal: casi todos los equipos serios separan a los desarrolladores originales de una fundación (a menudo en Suiza, Caimán o Islas Vírgenes) o de una DAO con su propia gobernanza, precisamente para trasladar el riesgo legal lejos de personas concretas. Los reguladores lo saben, y por eso han tendido a perseguir el punto que sí pueden tocar —el operador de la interfaz web, no el contrato inmutable en sí—: la SEC envió un Wells Notice a Uniswap Labs en 2024 acusando a la interfaz de operar como exchange, bróker y cámara de compensación no registrados, investigación que cerró sin cargos en febrero de 2025, un desenlace que Uniswap y buena parte del sector interpretaron como una validación tardía de que protocolo e interfaz son cosas distintas ante la ley. Diseñar pensando en esto —qué parte del sistema es verdaderamente inmutable y sin operador, y qué parte sigue teniendo a alguien identificable detrás— es una decisión de arquitectura legal tanto como técnica.",
      },
      {
        lens: "Ingeniería",
        text: "No todo diseño DeFi resuelve el emparejamiento igual: un AMM puro fija precio por fórmula y no necesita libro de órdenes, mientras que diseños híbridos como el de dYdX combinan un libro de órdenes fuera de cadena (rápido, sin coste de gas por cada oferta) con liquidación on-chain (verificable y sin custodio), un compromiso de ingeniería distinto al de un AMM. El gas es una restricción de diseño real: un mecanismo elegante mecánicamente puede ser inviable si cada interacción cuesta demasiado en L1, lo que explica por qué buena parte del diseño DeFi más sofisticado —órdenes límite, subastas holandesas, liquidaciones parciales— ha migrado a L2. El riesgo de contagio por composabilidad también se diseña, no solo se sufre: protocolos maduros incorporan límites de tasa (rate limits) y disyuntores (circuit breakers) que pausan automáticamente ciertas operaciones si se detecta una caída de precio anómala, conteniendo el efecto dominó antes de que se propague a los protocolos que dependen de él.",
      },
      {
        lens: "Cypherpunk",
        text: "Diseñar «de verdad» para minimizar la confianza es más difícil de lo que parece, y la práctica habitual de la «descentralización progresiva» —lanzar con un equipo que controla parámetros clave y transferir el control a una DAO más adelante— es un compromiso que el cypherpunk más purista vería con recelo: significa pedirle al usuario que confíe en el equipo «por ahora», justo lo que el diseño original quería evitar. La alternativa más fiel al espíritu original es separar con cuidado qué es inmutable desde el día uno (la lógica core del contrato) de qué puede ajustarse por gobernanza (parámetros como comisiones o límites de riesgo), de modo que ni siquiera el equipo fundador tenga la capacidad de cambiar las reglas de fondo más adelante. Es una decisión de diseño explícita, no un accidente: cuánta capacidad de intervención humana quieres dejar en el sistema es la pregunta más cypherpunk que puede hacerse un equipo antes de escribir la primera línea de código.",
      },
      {
        lens: "Banca y finanzas",
        text: "Diseñar renta fija en DeFi replica mecanismos que las mesas de renta fija tradicionales llevan décadas usando: protocolos como Pendle separan un activo que genera rendimiento en dos tokens —uno que da derecho al principal y otro al rendimiento futuro—, el mismo principio que los STRIPS de bonos del Tesoro estadounidense, que separan el principal de los cupones para negociarlos por separado. Para que la banca participe sin romper sus obligaciones de KYC, han surgido diseños de «DeFi institucional» con pools permisionados y listas de acceso —Aave Arc/Horizon es el ejemplo más citado—, que mantienen la lógica y la transparencia de un AMM o un mercado de préstamo público pero restringen quién puede entrar, un punto intermedio deliberado entre la apertura total de DeFi y el control de acceso que exige cualquier entidad regulada.",
      },
    ],
    concepts: [
      {
        term: "Invariante de producto constante",
        definition:
          "x·y = k: el producto de las reservas de un pool se mantiene salvo por las comisiones; de ahí sale el precio y el deslizamiento.",
      },
      {
        term: "Liquidez concentrada",
        definition:
          "Uniswap v3: el proveedor asigna liquidez a un rango de precios concreto, mejorando la eficiencia de capital a cambio de gestión activa.",
      },
      {
        term: "Curva StableSwap",
        definition:
          "Invariante de Curve que combina suma constante y producto constante para dar poco deslizamiento cerca de la paridad entre activos similares.",
      },
      {
        term: "Health factor",
        definition:
          "Ratio entre el valor del colateral ajustado y la deuda de una posición de préstamo. Por debajo de 1 la posición es liquidable.",
      },
      {
        term: "MEV",
        definition:
          "Valor máximo extraíble reordenando, insertando o censurando transacciones en un bloque. Afecta a precios de ejecución y a la equidad de la red.",
      },
      {
        term: "Préstamo relámpago",
        definition:
          "Préstamo sin colateral que se pide y devuelve en la misma transacción; legítimo para arbitraje, pero también vector de ataques a protocolos mal diseñados.",
      },
    ],
    quote: {
      text: "DeFi replantea la infraestructura financiera con software abierto y componible; puede ganar en eficiencia y transparencia, pero traslada el riesgo del intermediario al código y a los oráculos.",
      author: "Campbell R. Harvey et al.",
      source: "DeFi and the Future of Finance (Wiley, 2021) — síntesis",
    },
    stages: [
      {
        title: "AMMs",
        detail: "Producto constante, liquidez concentrada, StableSwap y deslizamiento.",
        content: [
          "La invariante de producto constante de Uniswap v2, x·y=k, define el precio marginal como la derivada del ratio entre reservas: cuanto más pequeño es un pool respecto al tamaño de la operación, más se mueve el precio con cada intercambio (mayor deslizamiento). Esa relación matemática es la que hay que dominar para estimar, antes de operar, cuánto va a mover el precio una orden de un tamaño dado en un pool concreto —información que cualquier agregador de DEX calcula automáticamente, pero que conviene saber derivar a mano para entender por qué un pool con poca liquidez es peligroso para órdenes grandes.",
          "La liquidez concentrada de Uniswap v3 divide el rango de precios en ticks discretos y permite a un proveedor de liquidez asignar capital solo a un rango específico, multiplicando su eficiencia de capital dentro de ese rango a cambio de dejar de generar comisiones en cuanto el precio sale de él. Diseñar una posición de liquidez concentrada exige, en la práctica, tomar una vista sobre el rango de precios esperado —una apuesta implícita sobre volatilidad— y aceptar la necesidad de rebalancear activamente si el precio se mueve de forma sostenida.",
          "La curva StableSwap de Curve combina suma constante (que da deslizamiento casi nulo cerca de la paridad, ideal para activos que deberían valer lo mismo) con producto constante (que evita que el pool se quede completamente vacío de un activo en un desequilibrio extremo), mediante un parámetro de amplificación que controla cuánto se acerca la curva a uno u otro comportamiento. Elegir bien ese parámetro es, en sí mismo, un ejercicio de diseño: demasiado alto y el pool se comporta mal ante desequilibrios grandes; demasiado bajo y se pierde la eficiencia cerca de la paridad que es la razón de ser de la curva.",
        ],
      },
      {
        title: "Préstamos",
        detail: "Curvas de tipo por utilización, health factor y liquidaciones.",
        content: [
          "El modelo de tipo de interés por utilización en Aave o Compound suele tener forma de «codo» (kinked): por debajo de un umbral óptimo de utilización, el tipo sube suavemente con la demanda de préstamo; por encima de ese umbral, sube de forma mucho más pronunciada, para desincentivar con fuerza que el pool se quede sin liquidez disponible para quien quiera retirar sus depósitos. Diseñar bien ese umbral y esas pendientes es un ejercicio de calibración entre atraer suficiente liquidez y no penalizar en exceso a los prestatarios en condiciones normales.",
          "El health factor de una posición se calcula como el valor del colateral ajustado por su factor de garantía (liquidation threshold, específico de cada activo según su volatilidad) dividido entre el valor de la deuda; por debajo de 1, la posición es liquidable. Protocolos avanzados como Aave v3 añaden modos de aislamiento (activos nuevos o más volátiles que solo pueden usarse como colateral de forma aislada, limitando el contagio si fallan) y e-mode (mayor apalancamiento permitido entre activos correlacionados, como dos stablecoins o ETH y un derivado líquido de ETH), ajustando el riesgo por tipo de activo en vez de aplicar un único parámetro global.",
          "El mecanismo de liquidación combina un incentivo económico —quien liquida se queda con el colateral con un descuento (el liquidation bonus)— con la necesidad de que ese descuento sea suficiente para cubrir el riesgo y el coste de gas de actuar rápido, pero no tan alto que penalice en exceso al prestatario por una caída de precio temporal. Diseñar estos parámetros exige simular escenarios de estrés de mercado, no solo condiciones normales.",
        ],
      },
      {
        title: "Stablecoins",
        detail: "Fiat, CDP y algorítmicas: qué sostiene y qué rompe un peg.",
        content: [
          "Una stablecoin respaldada por reservas fiat depende enteramente de la calidad y disponibilidad de esas reservas: efectivo y equivalentes de muy corto plazo (letras del Tesoro) son más líquidos y seguros que papel comercial o depósitos a plazo, y la diferencia se nota exactamente en los momentos de estrés, cuando todo el mundo quiere canjear a la vez. Los informes de atestación periódica —cada vez más exigidos por regulación como la GENIUS Act o MiCA— son la forma que tiene el mercado de verificar que las reservas declaradas existen de verdad.",
          "Una stablecoin con posición de deuda colateralizada (CDP), como DAI, mantiene su peg mediante una combinación de sobrecolateralización (depositar más valor del que se emite en stablecoin), una comisión de estabilidad que ajusta el coste de generar más DAI, y un módulo de estabilidad de tasa de ahorro (DSR) que sube o baja la rentabilidad de mantener DAI para atraer o repeler demanda según haga falta empujar el precio hacia la paridad.",
          "Las stablecoins algorítmicas o delta-neutrales intentan mantener el peg con arbitraje entre dos tokens (uno estable, otro de absorción de volatilidad) sin colateral tangible completo detrás, un diseño que funciona mientras haya confianza suficiente para que el arbitraje se ejecute en ambas direcciones. El colapso de UST en mayo de 2022 mostró el escenario de cola: si la confianza se rompe, la venta masiva del token de absorción de volatilidad puede entrar en una espiral que ningún mecanismo algorítmico, por bien diseñado que parezca en condiciones normales, consigue frenar.",
        ],
      },
      {
        title: "Riesgos",
        detail: "Oráculos, flash loans, MEV, puentes y un marco de evaluación de protocolos.",
        content: [
          "Defender un oráculo de manipulación combina varias técnicas: usar el precio promedio ponderado en el tiempo (TWAP) en vez del precio instantáneo, que es mucho más caro de manipular porque exige sostener el precio manipulado durante toda la ventana de tiempo, no solo durante una transacción; y agregar múltiples fuentes independientes (como hace Chainlink) para que manipular el precio final exija corromper varias de ellas a la vez, no solo el mercado más pequeño o menos líquido.",
          "El MEV (Maximal Extractable Value) toma varias formas: front-running (adelantarse a una transacción pendiente que se sabe que va a mover el precio), sandwich attacks (comprar justo antes y vender justo después de la operación de otro usuario, exprimiendo el deslizamiento que esa operación va a causar) y back-running (aprovechar el estado inmediatamente después de una transacción). Entender estas técnicas desde el lado defensivo —protección de deslizamiento máximo, uso de relays privados de transacciones que no exponen la operación al mempool público antes de confirmarse— es parte del trabajo de cualquiera que diseñe o use un protocolo con volumen significativo.",
          "Evaluar un protocolo con rigor exige un marco explícito: calidad del TVL (¿es capital real generando actividad, o incentivos de emisión inflando la cifra temporalmente?), alcance real de las auditorías (¿cubrieron la versión que está en producción hoy, o una anterior?), dependencias externas (¿de cuántos oráculos, puentes o protocolos de terceros depende?), y control de las claves de administración (¿cuántas firmas hacen falta para pausar o cambiar el contrato, y quiénes las tienen?). Ningún protocolo sale perfecto en las cuatro categorías; el objetivo es saber exactamente dónde está el riesgo antes de asignarle capital.",
        ],
      },
    ],
    outcomes: [
      "Explicar la matemática de un AMM y calcular la pérdida impermanente",
      "Evaluar un protocolo DeFi por su riesgo técnico, económico y de gobernanza",
      "Diseñar sobre el papel un mercado de préstamo con sus parámetros de riesgo",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=YBNMh-splmU", source: "Cyfrin Updraft", lang: "en" },
      { url: "https://www.youtube.com/watch?v=0bIQDj7S1h8", source: "Bit2Me Academy", lang: "es" },
    ],
    bibliography: [
      {
        title: "Decentralized Finance (especialización, audit gratuito)",
        author: "Campbell R. Harvey — Duke University",
        year: 2024,
        publisher: "Coursera",
        url: "https://www.coursera.org/specializations/decentralized-finance-duke",
      },
      {
        title: "Uniswap v3 Core (whitepaper)",
        author: "Uniswap Labs",
        year: 2021,
        publisher: "Uniswap Labs",
        url: "https://uniswap.org/whitepaper-v3.pdf",
      },
      {
        title: "StableSwap — Efficient Mechanism for Stablecoin Liquidity",
        author: "Michael Egorov",
        year: 2019,
        publisher: "Curve Finance",
        url: "https://curve.fi/files/stableswap-paper.pdf",
      },
      {
        title: "Aave Protocol V3 — Technical Paper",
        author: "Aave",
        year: 2022,
        publisher: "Aave",
        url: "https://github.com/aave/aave-v3-core/blob/master/techpaper/Aave_V3_Technical_Paper.pdf",
      },
      {
        title: "Flash Boys 2.0: Frontrunning, Transaction Reordering, and Consensus Instability in DEXs",
        author: "Daian, Goldfeder, Kell et al.",
        year: 2019,
        publisher: "arXiv:1904.05234",
        url: "https://arxiv.org/abs/1904.05234",
      },
      {
        title: "DeFi TVL y métricas por protocolo (datos en vivo)",
        author: "DefiLlama",
        year: 2026,
        publisher: "DefiLlama",
        url: "https://defillama.com/",
      },
      {
        title: "A Win for DeFi — SEC Closes Investigation into Uniswap Labs",
        author: "Uniswap Labs",
        year: 2025,
        publisher: "Uniswap Blog",
        url: "https://blog.uniswap.org/a-win-for-defi",
      },
    ],
  },
  {
    slug: "token-engineering",
    title: "Ingeniería de tokens",
    tagline: "Diseño de incentivos y economías on-chain.",
    sources:
      "A partir de los textos fundacionales de Trent McConaghy (BlockScience), «Foundations of Cryptoeconomic Systems» de Voshmgir y Zargham, el paper de financiación cuadrática de Buterin, Hitzig y Weyl, la documentación de cadCAD y el material de TE Academy.",
    overview: [
      "Token engineering trata los sistemas de tokens como lo que son: sistemas dinámicos con agentes que responden a incentivos. La disciplina —acuñada por Trent McConaghy y desarrollada por BlockScience y la comunidad TE— propone analizar, diseñar y verificar esos sistemas con el rigor de otras ingenierías, en lugar de improvisar la «tokenomics» en una hoja de cálculo.",
      "El itinerario empieza por mechanism design y teoría de juegos: qué es la compatibilidad de incentivos, cómo se consigue resistencia a Sybil, y por qué la ley de Goodhart castiga a quien optimiza una métrica que se convierte en objetivo. Sobre esa base se estudia la tokenómica propiamente dicha: calendario de emisión, distribución inicial, vesting y cliffs, sumideros y fuentes de demanda, captura de valor y los modelos vote-escrow (ve-tokens) que han marcado el sector.",
      "La simulación es lo que distingue a la ingeniería del relato. Con cadCAD/radCAD se construyen modelos basados en agentes: se definen estados, políticas y mecanismos, se barren parámetros y se observa cómo evoluciona el sistema bajo distintos escenarios y choques antes de desplegar nada.",
      "Gobernanza cierra el círculo: mecanismos de voto (token-weighted, cuadrático, conviction voting), delegación, gestión de tesorería, financiación de bienes públicos (quadratic funding) y minimización de gobernanza. El objetivo del itinerario es que puedas partir de un objetivo económico, diseñar los incentivos, simularlos y defender el diseño con datos.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Quien diseña el calendario de emisión de un token ejerce, de facto, un poder parecido al de un banco central —decide cuánta «masa monetaria» nueva entra en el sistema y cuándo— pero sin ninguno de los mecanismos de rendición de cuentas (mandato legal, comparecencias, un banco central independiente) que legitiman esa función en una economía real. La ley de Goodhart aparece por todas partes en token engineering: en cuanto un protocolo recompensa una métrica concreta —TVL, volumen, número de direcciones activas— esa métrica deja de medir salud real y empieza a medir cuánto la está gamificando la gente, como se vio con el farming de TVL que infló cifras sin actividad económica real detrás. El problema de fondo que todo diseño de tokenomics intenta resolver es la captura de valor: un protocolo puede generar muchísimo uso real y, aun así, que su token no capture nada de ese valor si el diseño de incentivos no ata uno a otro.",
      },
      {
        lens: "Legal",
        text: "Cómo se distribuye y libera un token (vesting) no es solo una decisión de diseño económico, es la variable que más ha determinado si la SEC lo trata como valor negociable. En SEC v. Kik Interactive (2020), un tribunal federal declaró que la preventa de tokens Kin a inversores cualificados y la venta pública posterior formaban una sola oferta integrada de valores no registrada —precisamente porque el equipo se reservó y liberó tokens de forma escalonada antes de la cotización pública, generando la «expectativa de beneficio a partir del esfuerzo de terceros» que exige el test Howey. Es la razón por la que muchos proyectos diseñan hoy el vesting del equipo y de los inversores con la vista puesta en ese precedente: cuanto más se parezca la estructura a una preventa privada con expectativa de revalorización antes del lanzamiento público, mayor es el riesgo de que se le aplique el mismo régimen que a una oferta de valores tradicional.",
      },
      {
        lens: "Ingeniería",
        text: "Construir un modelo en cadCAD es, en la práctica, un ejercicio de arquitectura de software antes que de economía: se separan con disciplina el estado del sistema, las políticas (qué decisiones toman los agentes) y los mecanismos (cómo esas decisiones actualizan el estado), exactamente el mismo patrón de separación de responsabilidades que se enseña en ingeniería de software convencional. Simular miles de combinaciones de parámetros (barrido paramétrico) para ver qué escenarios rompen el sistema exige infraestructura de cómputo pensada para eso, no una hoja de cálculo. En la parte de gobernanza, la ejecución técnica también importa: Snapshot permite votar off-chain sin coste de gas para señalizar intención, mientras que un contrato Governor (el estándar de facto de OpenZeppelin) ejecuta on-chain, de forma vinculante y automática, lo que la votación decide —dos piezas de infraestructura con garantías muy distintas que un diseño de gobernanza serio combina a propósito.",
      },
      {
        lens: "Cypherpunk",
        text: "Vitalik Buterin distinguió en 2017 tres ejes de descentralización —arquitectónica, política y lógica— y advirtió que una blockchain puede ser políticamente descentralizada (nadie la controla) y aun así tener una gobernanza on-chain capturable por quien acumule suficientes tokens: un token, un voto reproduce exactamente la plutocracia que el dinero ya genera fuera de la cadena, algo que traiciona la vena más igualitaria del pensamiento cypherpunk. El propio Buterin ha defendido desde entonces minimizar la gobernanza on-chain siempre que se pueda, prefiriendo el consenso social off-chain y, en última instancia, el hard fork como mecanismo de cambio, precisamente para no crear un punto de captura formal. El voto cuadrático y el conviction voting son intentos de diseño de corregir ese problema —dar más peso a la intensidad de la preferencia y a cuánta gente opina, no solo a cuánto capital tiene cada uno— sin volver a necesitar una autoridad central que decida por todos.",
      },
      {
        lens: "Banca y finanzas",
        text: "Gestionar la tesorería de una DAO se parece a gestionar el patrimonio de una fundación universitaria o el balance de un banco —diversificación, previsión de runway, política de gasto—, con una diferencia radical: toda la contabilidad es pública y auditable por cualquiera en tiempo real, al contrario que el balance opaco de una tesorería corporativa tradicional. El ve-tokenomics (bloquear tokens a cambio de más poder de voto y más recompensas) es, en esencia, el mismo mecanismo que un depósito a plazo fijo con mejor tipo de interés cuanto más tiempo te comprometes a no retirar el dinero: ambos usan la iliquidez voluntaria como palanca para alinear al participante con el largo plazo. Reconocer ese paralelismo ayuda a evaluar un diseño ve-token con las mismas preguntas que un banquero se haría sobre un depósito a plazo: ¿qué pasa si todo el mundo quiere salir a la vez, y qué tan realista es esa posibilidad dado el diseño?",
      },
    ],
    concepts: [
      {
        term: "Compatibilidad de incentivos",
        definition:
          "Propiedad de un mecanismo en el que a cada participante le conviene actuar de forma honesta o alineada con el objetivo del sistema.",
      },
      {
        term: "Resistencia a Sybil",
        definition:
          "Capacidad de un sistema para que crear muchas identidades falsas no dé ventaja: por coste, por prueba de personalidad o por reputación.",
      },
      {
        term: "Sumidero / fuente de tokens",
        definition:
          "Mecanismos que retiran tokens de circulación (quema, staking bloqueado, fees) o que los introducen (emisión, recompensas). Su balance define la presión sobre el precio.",
      },
      {
        term: "ve-tokenomics",
        definition:
          "Modelo vote-escrow: bloquear el token durante un tiempo otorga poder de voto y recompensas, alineando a los holders con el largo plazo.",
      },
      {
        term: "Financiación cuadrática",
        definition:
          "Reparto de fondos de un pool común en proporción al cuadrado de la suma de raíces de las aportaciones: prioriza el número de contribuyentes sobre el tamaño.",
      },
      {
        term: "cadCAD",
        definition:
          "Framework de Python para modelar sistemas complejos como máquinas de estados con políticas y mecanismos, y simular su evolución barriendo parámetros.",
      },
    ],
    quote: {
      text: "Token engineering es la teoría, la práctica y las herramientas para analizar, diseñar y verificar sistemas de tokens.",
      author: "Trent McConaghy",
      source: "Towards a Practice of Token Engineering (2018) — paráfrasis",
    },
    stages: [
      {
        title: "Diseño de mecanismos",
        detail: "Incentivos, teoría de juegos y resistencia a Sybil.",
        content: [
          "El mechanism design parte de una pregunta inversa a la de la teoría de juegos clásica: en vez de analizar qué pasa dado un juego fijo, se diseña el juego (las reglas, los pagos, la información disponible) para que el resultado deseado emerja del comportamiento egoísta y racional de los participantes, sin necesitar que nadie actúe altruistamente. Un mecanismo es compatible con incentivos cuando a cada participante le conviene revelar su información real o actuar honestamente, precisamente porque cualquier otra estrategia le sale peor.",
          "La resistencia a Sybil —que crear muchas identidades falsas no dé ventaja alguna— es uno de los problemas de diseño más recurrentes en sistemas descentralizados, porque no existe una autoridad central que verifique identidades. Las soluciones típicas atan el peso de cada participante a algo costoso de replicar: capital económico (proof of stake, un token bloqueado), trabajo computacional (proof of work), o pruebas de personalidad único (proof of humanity, verificación biométrica descentralizada), cada una con sus propios costes y vulnerabilidades.",
          "La ley de Goodhart —«cuando una medida se convierte en objetivo, deja de ser una buena medida»— es la advertencia constante en todo diseño de incentivos: si recompensas TVL, la gente optimizará para inflar el TVL, no necesariamente para generar valor real; si recompensas volumen de transacciones, aparecerá wash trading. Anticipar cómo se puede «gamificar» cada métrica antes de atarle una recompensa económica es, en la práctica, la mitad del trabajo de un token engineer.",
        ],
      },
      {
        title: "Tokenomics",
        detail: "Emisión, distribución, vesting, sumideros/fuentes y captura de valor.",
        content: [
          "El calendario de emisión de un token —cuánto se crea, con qué ritmo, durante cuánto tiempo— determina buena parte de su comportamiento de precio a largo plazo: una emisión que se acelera con el tiempo diluye a los holders tempranos más rápido de lo esperado; una emisión decreciente (como el halving de Bitcoin) da una narrativa de escasez creciente, pero también reduce el presupuesto de seguridad o de incentivos disponible para el protocolo según pasa el tiempo, algo que hay que compensar con otra fuente de ingresos.",
          "El vesting —el calendario según el cual el equipo fundador y los inversores tempranos pueden vender sus tokens— es tanto una herramienta de alineación de incentivos (nadie quiere que el equipo abandone el proyecto nada más cobrar) como, como se vio en la perspectiva legal de este itinerario, una variable que los reguladores examinan de cerca para decidir si una oferta de tokens se parece a una oferta de valores no registrada. Un vesting típico incluye un cliff (un periodo inicial sin liberar nada) seguido de una liberación lineal o escalonada durante varios años.",
          "Los sumideros de tokens (mecanismos que retiran unidades de circulación: quema de comisiones, staking bloqueado, requisitos de uso) y las fuentes (emisión, recompensas) definen juntos la presión neta sobre la oferta circulante. Pero la pregunta más importante de todo el diseño de tokenomics no es cuánta oferta hay, sino si el token captura algo del valor que el protocolo genera —mediante recompra y quema de comisiones reales, mediante derechos de gobernanza sobre decisiones que importan, o mediante acceso exclusivo a algo escaso—, porque un token sin ningún mecanismo de captura de valor tiende, con el tiempo, a no conservarlo por mucho volumen de uso que tenga el protocolo detrás.",
        ],
      },
      {
        title: "Simulación",
        detail: "Modelos basados en agentes con cadCAD y barrido de parámetros.",
        content: [
          "Un modelo basado en agentes en cadCAD se construye separando tres piezas: el estado del sistema (qué variables lo describen en un momento dado —precio, oferta circulante, número de holders...), las políticas (funciones que, dado el estado actual, deciden qué acción toma cada tipo de agente: un holder, un validador, un arbitrajista) y los mecanismos (funciones que actualizan el estado según las acciones decididas). Esa separación permite razonar sobre cada pieza por separado y sustituir un supuesto de comportamiento de agente sin tener que rehacer todo el modelo.",
          "El barrido de parámetros consiste en ejecutar el mismo modelo cientos o miles de veces variando sistemáticamente valores clave —el porcentaje de emisión, el umbral de un mecanismo de liquidación, la agresividad de un agente arbitrajista— para ver en qué rango de valores el sistema se comporta de forma estable y en cuál se rompe. Es la diferencia entre «creo que este parámetro es razonable» y «he probado 500 combinaciones y el sistema se mantiene estable en este rango específico, pero colapsa fuera de él».",
          "Ningún modelo de simulación es mejor que los supuestos de comportamiento de sus agentes: si se asume que todos los participantes actúan de forma puramente racional y en la práctica actúan con sesgos, pánico o coordinación social (comportamiento de manada en una caída de precio, por ejemplo), el modelo puede dar una falsa sensación de seguridad. La disciplina consiste en documentar explícitamente qué supuestos se están haciendo y validarlos, cuando sea posible, contra el comportamiento observado en protocolos reales similares.",
        ],
      },
      {
        title: "Gobernanza",
        detail: "Mecanismos de voto, tesorería, quadratic funding y minimización de gobernanza.",
        content: [
          "El voto ponderado por tokens (token-weighted voting) es el mecanismo más simple y el más usado, pero reproduce directamente la desigualdad de capital en poder de decisión —quien tiene más tokens decide más—, lo que en la práctica concentra el control en unos pocos holders grandes (ballenas) o en los fondos de capital riesgo que invirtieron temprano. El voto cuadrático intenta corregirlo: el coste de emitir n votos sobre una misma propuesta crece con el cuadrado de n, así que concentrar mucho poder de voto en una sola decisión sale desproporcionadamente caro, dando más peso relativo a que mucha gente distinta opine un poco que a que una persona opine mucho.",
          "La gestión de tesorería de una DAO —normalmente varios millones en criptoactivos, a veces mal diversificados si están concentrados en el propio token del protocolo— exige las mismas decisiones que cualquier gestión de patrimonio institucional: cuánto gastar por periodo (runway), cuánto diversificar fuera del token nativo para no depender enteramente de su propio precio, y qué proceso de gobernanza aprueba cada desembolso relevante, todo ello de forma pública y auditable en tiempo real por cualquiera.",
          "La financiación cuadrática (quadratic funding), usada por Gitcoin para repartir fondos entre bienes públicos del ecosistema, combina las aportaciones individuales con una fórmula que prioriza el número de contribuyentes distintos sobre el tamaño de cada aportación —un proyecto con 1.000 aportaciones pequeñas recibe más fondos de contrapartida que uno con una sola aportación grande del mismo importe total—, un mecanismo diseñado explícitamente para financiar lo que le importa a mucha gente, no solo lo que le importa a quien tiene más capital. La minimización de gobernanza, por último, es la disciplina de preguntarse en cada decisión de diseño si de verdad hace falta un voto on-chain o si una regla fija, inmutable desde el despliegue, cumpliría la misma función con menos superficie de captura.",
        ],
      },
    ],
    outcomes: [
      "Diseñar el modelo económico de un token con su calendario y sus incentivos",
      "Construir y ejecutar una simulación basada en agentes del sistema",
      "Elegir y justificar un mecanismo de gobernanza para un protocolo concreto",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=45P4vsGmDk4", source: "cadCAD · BlockScience", lang: "en" },
    ],
    bibliography: [
      {
        title: "Towards a Practice of Token Engineering",
        author: "Trent McConaghy",
        year: 2018,
        publisher: "Ocean Protocol / BlockScience",
        url: "https://blog.oceanprotocol.com/towards-a-practice-of-token-engineering-b02feeeff7ca",
      },
      {
        title: "Foundations of Cryptoeconomic Systems",
        author: "Shermin Voshmgir, Michael Zargham",
        year: 2020,
        publisher: "WU Vienna — Working Paper Series / Cryptoeconomic Systems",
        url: "https://epub.wu.ac.at/7309/",
      },
      {
        title: "A Flexible Design for Funding Public Goods (Quadratic Funding)",
        author: "Vitalik Buterin, Zoë Hitzig, E. Glen Weyl",
        year: 2019,
        publisher: "arXiv:1809.06421",
        url: "https://arxiv.org/abs/1809.06421",
      },
      {
        title: "cadCAD — Documentación",
        author: "cadCAD community / BlockScience",
        year: 2025,
        publisher: "cadCAD.org",
        url: "https://docs.cadcad.org/",
      },
      {
        title: "Token Engineering Academy — cursos",
        author: "TE Academy",
        year: 2025,
        publisher: "Token Engineering Commons",
        url: "https://tokenengineering.net/",
      },
      {
        title: "The Meaning of Decentralization",
        author: "Vitalik Buterin",
        year: 2017,
        publisher: "Medium",
        url: "https://medium.com/@VitalikButerin/the-meaning-of-decentralization-a0c92b76a274",
      },
      {
        title: "SEC Obtains Final Judgment Against Kik Interactive For Unregistered Offering",
        author: "U.S. Securities and Exchange Commission",
        year: 2020,
        publisher: "SEC",
        url: "https://www.sec.gov/newsroom/press-releases/2020-262",
      },
    ],
  },
  {
    slug: "business",
    title: "Negocio",
    tagline: "Estrategia y modelos de negocio con blockchain.",
    sources:
      "A partir de «Do you need a Blockchain?» de Wüst y Gervais, la tesis «Fat Protocols» de Joel Monegro, «Some Simple Economics of the Blockchain» de Catalini y Gans (NBER), los toolkits del World Economic Forum, el informe «From ripples to waves» de McKinsey y el State of Crypto de a16z (2025-2026).",
    overview: [
      "El itinerario Negocio responde a la pregunta que se hace toda dirección: ¿esto para qué me sirve y cuándo aporta valor? Se aprende a distinguir los casos en los que una blockchain resuelve un problema real —varias partes que no se fían entre sí, necesidad de un registro común y auditable, liquidación entre entidades— de los que se resuelven mejor con una base de datos normal. El árbol de decisión de Wüst y Gervais es la herramienta central.",
      "A partir de ahí se estudian los modelos de negocio: la tesis de los «fat protocols» y su matiz posterior, el uso de tokens para arrancar redes y resolver el problema del arranque en frío, los modelos B2B de liquidación y conciliación, y la tokenización de activos como palanca de nuevos productos (enlaza con el módulo 6 de Fundamentals). Se analiza también el problema de la velocidad del token y por qué muchos diseños de utilidad no capturan valor.",
      "La estrategia incluye el go-to-market y la adopción: infraestructura permisionada frente a pública, integración con sistemas existentes, y la regulación como restricción de diseño —en Europa, MiCA marca qué se puede lanzar y cómo—. Se revisan iniciativas de banca e infraestructura de mercados (proyectos de liquidación mayorista de bancos centrales, consorcios de tokenización) para ver qué está pasando de verdad.",
      "El itinerario se apoya en datos actuales de 2026: volúmenes de pagos con stablecoins, crecimiento de deuda pública tokenizada y de crédito privado on-chain, y adopción empresarial. El resultado esperado es que sepas construir un caso de negocio honesto: qué mejora, cuánto, para quién, y qué riesgos y costes trae.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "Las stablecoins son, hoy, el caso más claro de encaje producto-mercado del sector: su volumen de liquidación bruta ya rivaliza con el de las grandes redes de tarjetas en varias comparativas recientes, aunque compuesto en gran parte por actividad entre exchanges y protocolos, no solo pagos de consumo. Evaluar si lanzar un producto blockchain ahora o esperar es, en el fondo, un problema de opciones reales: la incertidumbre regulatoria y tecnológica tiene valor de opción, y a veces la decisión correcta es pagar el coste de esperar más claridad (como ha hecho gran parte de la banca hasta MiCA) en vez de comprometer capital de forma irreversible demasiado pronto. Y como en cualquier mercado de dos lados —un exchange necesita compradores y vendedores, un protocolo de préstamo necesita prestamistas y prestatarios—, el valor de la red crece más que proporcionalmente con sus usuarios, lo que explica por qué construir la primera masa crítica (el problema del arranque en frío del módulo Business) es la parte más cara y más determinante de cualquier caso de negocio blockchain.",
      },
      {
        lens: "Legal",
        text: "Estructurar legalmente una empresa blockchain suele exigir separar quién emite el token de quién opera el negocio: una fundación o entidad emisora que asume el riesgo regulatorio de la oferta de criptoactivos, y una sociedad operativa aparte que factura por servicios, consultoría o licencias de software —una separación que contiene la responsabilidad legal en vez de concentrarla toda en una sola entidad. Sea cual sea la retórica de descentralización, los términos de servicio y el contrato de venta de tokens siguen siendo la capa legal que de verdad se puede hacer cumplir en un tribunal. Y como el código del protocolo en sí no se puede «poseer» del todo si es abierto, buena parte de los modelos de negocio viables giran en torno a monetizar una capa por encima del protocolo —soporte, una interfaz mejor, funciones empresariales— en vez del protocolo mismo, el mismo patrón de «open core» que ya usan muchas empresas de software libre tradicional.",
      },
      {
        lens: "Ingeniería",
        text: "Decidir sobre qué cadena construir es, para quien dirige el negocio, tanto una decisión técnica como estratégica: una cadena pública da máxima apertura y componibilidad a cambio de menos control; una red permisionada da control y privacidad a cambio de perder parte de la confianza distribuida que hace valiosa a una blockchain en primer lugar; una app-chain o un rollup propio da control total sobre las reglas al precio de asumir la responsabilidad de mantener esa infraestructura funcionando. También hay que decidir si operar tu propio nodo o depender de un proveedor de infraestructura (Infura, Alchemy): montar infraestructura propia da independencia pero cuesta ingeniería y operación continuas, mientras que depender de un tercero es más barato al principio pero introduce un punto único de fallo y un proveedor del que tu negocio pasa a depender —una decisión de «build vs. buy» clásica, aplicada a blockchain.",
      },
      {
        lens: "Cypherpunk",
        text: "Hay una tensión de fondo en «hacer negocio» sobre una tecnología nacida de un movimiento anti-institucional: la mayoría de las startups blockchain con más éxito comercial han adoptado la estética y el vocabulario cypherpunk —descentralización, soberanía, «no confíes, verifica»— mientras construyen por debajo una estructura convencional de empresa con capital de riesgo, equity y propiedad intelectual, no muy distinta de cualquier startup de software. Es una apuesta filosófica distinta a la de los protocolos financiados como bien público —sin equity, sostenidos con grants o con la propia tesorería del protocolo—, que se acercan más al espíritu original de regalar infraestructura al público sin capturar valor de forma privada. Ninguna de las dos vías es ilegítima, pero un caso de negocio honesto debería ser explícito sobre cuál de las dos está construyendo, en vez de usar el lenguaje de una para vender el modelo de la otra.",
      },
      {
        lens: "Banca y finanzas",
        text: "El negocio de emitir una stablecoin es, en esencia, el negocio de un banco estrecho o un fondo del mercado monetario: el emisor invierte las reservas que respaldan el token (letras del Tesoro a corto plazo, sobre todo) y se queda con los intereses, mientras que quien tiene la stablecoin no cobra ese rendimiento —el mismo modelo que ha hecho a Tether y Circle extraordinariamente rentables sin las exigencias de capital ni el seguro de depósitos de un banco tradicional. Ese hueco regulatorio es justo lo que persigue cerrar la legislación reciente: la GENIUS Act, firmada en EE. UU. en julio de 2025, exige reservas totalmente respaldadas 1:1, auditorías periódicas y procedimientos claros de canje, un marco paralelo (aunque no idéntico) al régimen de e-money tokens de MiCA en la UE. Cualquier caso de negocio que dependa de emitir o integrar una stablecoin tiene que construirse ya asumiendo este nivel de exigencia regulatoria, no como una amenaza futura.",
      },
    ],
    concepts: [
      {
        term: "Test «¿necesitas una blockchain?»",
        definition:
          "Árbol de decisión (Wüst-Gervais): ¿hay que almacenar estado? ¿varios escritores? ¿pueden confiar en un tercero? Si no, ¿pública o permisionada?",
      },
      {
        term: "Tesis de los fat protocols",
        definition:
          "Idea de que en cripto el valor se acumula en la capa de protocolo (el token) y no tanto en las aplicaciones, al revés que en la web tradicional.",
      },
      {
        term: "Problema del arranque en frío",
        definition:
          "Una red sin usuarios no aporta valor y por eso no atrae usuarios. Los tokens sirven para subvencionar a los primeros participantes y romper el ciclo.",
      },
      {
        term: "Problema de la velocidad del token",
        definition:
          "Si un token solo se usa de paso para acceder a un servicio, tiende a no retener valor; el diseño debe crear razones para mantenerlo.",
      },
      {
        term: "Permisionado vs. permisionless",
        definition:
          "Red cerrada a participantes autorizados (empresas, consorcios) frente a red abierta a cualquiera. Cambia gobernanza, coste y propuesta de valor.",
      },
    ],
    quote: {
      text: "The next big thing will start out looking like a toy.",
      author: "Chris Dixon",
      source: "cdixon.org (2010)",
    },
    stages: [
      {
        title: "Blockchain",
        detail: "Fundamentos para dirección: qué es y qué no resuelve.",
        content: [
          "El árbol de decisión de Wüst y Gervais («Do you need a Blockchain?», 2018) sigue siendo la herramienta más citada para responder a la pregunta que se hace toda dirección antes de encargar un proyecto blockchain: ¿hace falta almacenar un estado compartido? ¿hay varios escritores que necesitan actualizar ese estado? Si solo hay un escritor, una base de datos normal basta. ¿Esos escritores pueden confiar en un tercero para arbitrar? Si sí, una base de datos con un intermediario de confianza es más simple y más barata que cualquier blockchain. Solo cuando la respuesta a todas estas preguntas apunta a «no hay un tercero de confianza posible pero hace falta coordinación entre partes que no se fían entre sí» empieza a tener sentido evaluar blockchain como solución.",
          "Un error habitual en dirección es tratar «blockchain» como una palabra mágica que resuelve automáticamente problemas de confianza, coordinación o eficiencia. No lo hace: sustituye la confianza en un intermediario concreto por confianza en un protocolo y en quienes lo mantienen, lo cual solo es una mejora si esa confianza distribuida es de verdad más fiable, más barata o más neutral que la alternativa centralizada que ya existe —y no siempre lo es.",
          "Para una dirección no técnica, el punto de partida útil no es aprender a programar contratos, sino aprender a formular las preguntas correctas a un equipo técnico: ¿qué problema de coordinación resuelve esto que no resolvería ya un proveedor externo de confianza? ¿Qué parte del sistema necesita de verdad estar en una blockchain pública, y qué parte podría vivir perfectamente en una base de datos convencional? Esa disciplina de pregunta, más que cualquier detalle técnico, es lo que distingue un caso de negocio honesto de uno que usa blockchain como etiqueta de marketing.",
        ],
      },
      {
        title: "Modelos de negocio",
        detail: "Fat protocols, tokens para redes, B2B y captura de valor.",
        content: [
          "La tesis de los «fat protocols» de Joel Monegro (2016) observó que, al contrario que en la web tradicional —donde el valor se acumula en la capa de aplicación (Google, Facebook) y el protocolo subyacente (HTTP, TCP/IP) no captura casi nada—, en cripto el valor tiende a acumularse en la capa de protocolo (el token de la blockchain) más que en las aplicaciones construidas encima. La tesis se ha matizado con los años —muchas aplicaciones con su propio token también capturan valor considerable—, pero sigue siendo un marco útil para preguntarse, en cualquier nuevo proyecto, en qué capa se va a acumular el valor y por qué.",
          "Usar un token para resolver el problema del arranque en frío —una red sin usuarios no atrae usuarios, precisamente porque no aporta valor sin ellos— es uno de los patrones de modelo de negocio más distintivos del sector: se subvenciona a los primeros participantes con emisión de token para romper ese círculo vicioso, apostando a que, una vez alcanzada una masa crítica de usuarios reales, el valor generado sostenga la demanda del token sin necesitar más subsidio. El riesgo, si el valor real no llega a tiempo, es acabar con una red vacía en cuanto se retira el incentivo artificial.",
          "Los modelos B2B de liquidación y conciliación —donde varios bancos o empresas comparten un libro contable para evitar reconciliar registros duplicados por separado— capturan valor de forma distinta: no mediante un token especulativo, sino cobrando por el software, por la integración o por el volumen de transacciones procesadas, un modelo de negocio mucho más convencional (licencia de software o SaaS) construido sobre tecnología blockchain, a menudo sin ningún token público de por medio.",
        ],
      },
      {
        title: "Tokenización",
        detail: "Nuevos productos sobre activos tokenizados y su caso de negocio.",
        content: [
          "Tokenizar un activo abre la puerta a productos financieros que antes no eran viables por coste operativo: fraccionar un inmueble en participaciones de cien euros no compensaba el coste legal y administrativo de gestionar miles de copropietarios con herramientas tradicionales, pero sí compensa si la emisión, el registro de propiedad y el reparto de rentas se automatizan en un contrato inteligente. El caso de negocio no está en la tecnología en sí, está en el mercado nuevo que esa reducción de coste operativo hace posible abrir.",
          "El fraccionamiento por sí solo no genera demanda: hace falta que exista un mercado secundario donde esas participaciones se puedan revender con cierta liquidez, o el producto tokenizado no es más atractivo que su versión tradicional ilíquida, solo tiene una interfaz más moderna. Evaluar el caso de negocio de un activo tokenizado exige preguntarse honestamente si se está resolviendo un problema real de liquidez o de acceso, o si se está añadiendo una capa tecnológica sobre un producto que, en el fondo, sigue siendo tan ilíquido como antes.",
          "Los productos tokenizados con más tracción real hasta la fecha —fondos del mercado monetario, deuda pública a corto plazo— comparten una característica: el activo subyacente ya era de por sí muy líquido y estandarizado, así que tokenizar solo aceleró su liquidación sin tener que resolver además un problema de liquidez de origen. Construir el caso de negocio sobre un activo estructuralmente ilíquido (un edificio único, por ejemplo) es un reto de negocio mucho más difícil, aunque técnicamente la tokenización sea igual de sencilla en ambos casos.",
        ],
      },
      {
        title: "Estrategia",
        detail: "Go-to-market, adopción, permisionado vs. público y regulación como límite.",
        content: [
          "Elegir entre una infraestructura permisionada (una red privada entre unos pocos participantes conocidos, como Hyperledger Besu o Quorum) y una pública exige valorar un trade-off claro: lo permisionado da control sobre quién participa, cumplimiento más sencillo y mayor privacidad, a cambio de perder buena parte de la confianza distribuida y de la composabilidad abierta que hace valiosa a una red pública en primer lugar. Muchas iniciativas empresariales empiezan permisionadas —más fácil de vender internamente, menos riesgo regulatorio— y evalúan después si migrar a una red pública aporta suficiente valor adicional como para justificar el cambio.",
          "La estrategia de adopción tiene que integrar la infraestructura existente de la empresa, no sustituirla de golpe: pocas organizaciones pueden permitirse reescribir sus sistemas centrales para acomodar blockchain, así que el patrón habitual es una integración incremental, empezando por un caso de uso acotado y de bajo riesgo —trazabilidad de una cadena de suministro concreta, por ejemplo— antes de escalar a procesos más críticos.",
          "La regulación no es un obstáculo externo al diseño de la estrategia, es una restricción de diseño desde el primer día: en la UE, MiCA determina qué se puede lanzar y bajo qué licencia; para un producto financiero, la clasificación del token (módulo 7 de Fundamentals) decide directamente qué régimen aplica y cuánto tiempo y capital hace falta para lanzar de forma legal. Ignorar esto en la fase de estrategia —diseñar primero el producto y preguntar por la regulación después— es la causa más común de que un proyecto viable técnicamente resulte inviable legalmente cuando ya se ha invertido en construirlo.",
        ],
      },
    ],
    outcomes: [
      "Decidir con criterio si un proyecto necesita blockchain o no",
      "Construir un caso de negocio con su propuesta de valor y sus riesgos",
      "Comparar modelos de token y explicar cómo cada uno captura valor",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=XR8GzlUbyi4", source: "Telefónica Tech", lang: "es" },
      { url: "https://www.youtube.com/watch?v=KB9Eluyqps0", source: "BBVA Spark", lang: "es" },
    ],
    bibliography: [
      {
        title: "Do you need a Blockchain?",
        author: "Karl Wüst, Arthur Gervais",
        year: 2018,
        publisher: "IEEE CVCBT / IACR ePrint 2017/375",
        url: "https://eprint.iacr.org/2017/375",
      },
      {
        title: "Fat Protocols",
        author: "Joel Monegro",
        year: 2016,
        publisher: "Union Square Ventures",
        url: "https://www.usv.com/writing/2016/08/fat-protocols/",
      },
      {
        title: "Some Simple Economics of the Blockchain",
        author: "Christian Catalini, Joshua S. Gans",
        year: 2016,
        publisher: "NBER Working Paper 22952",
        url: "https://www.nber.org/papers/w22952",
      },
      {
        title: "Blockchain / Digital Assets — toolkits e informes",
        author: "World Economic Forum",
        year: 2025,
        publisher: "WEF",
        url: "https://www.weforum.org/communities/digital-assets/",
      },
      {
        title: "From ripples to waves: The transformational power of tokenizing assets",
        author: "McKinsey & Company",
        year: 2024,
        publisher: "McKinsey Financial Services",
        url: "https://www.mckinsey.com/industries/financial-services/our-insights/from-ripples-to-waves-the-transformational-power-of-tokenizing-assets",
      },
      {
        title: "State of Crypto Report",
        author: "a16z crypto",
        year: 2025,
        publisher: "Andreessen Horowitz",
        url: "https://a16zcrypto.com/state-of-crypto/",
      },
      {
        title: "Fact Sheet: President Donald J. Trump Signs GENIUS Act into Law",
        author: "The White House",
        year: 2025,
        publisher: "whitehouse.gov",
        url: "https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-signs-genius-act-into-law/",
      },
    ],
  },
  {
    slug: "legal",
    title: "Legal",
    tagline: "El marco regulatorio de los activos digitales.",
    sources:
      "A partir del Reglamento (UE) 2023/1114 (MiCA) y sus medidas de nivel 2 y 3 de ESMA y EBA, el Reglamento (UE) 2023/1113 (Travel Rule), el paquete AML de la UE y la AMLA, el Régimen Piloto DLT (UE 2022/858), DORA (UE 2022/2554) y la normativa española (CNMV, Banco de España, Agencia Tributaria).",
    overview: [
      "El itinerario Legal amplía el módulo 7 hasta un nivel operativo. MiCA se recorre título a título: obligaciones de white paper para los criptoactivos que no son ART ni EMT, régimen reforzado de los asset-referenced tokens, régimen de los e-money tokens, autorización y pasaporte europeo de los proveedores de servicios (CASP), y las normas de abuso de mercado aplicadas a los criptoactivos.",
      "Sobre el texto base se estudian las medidas de nivel 2 y 3 —los estándares técnicos (RTS/ITS) y las guías de ESMA y EBA que concretan cómo se cumple—, y la interacción de MiCA con el resto del marco financiero: MiFID II para los que sí son instrumentos financieros, el Régimen Piloto DLT para infraestructuras de mercado, y DORA para la resiliencia operativa digital de las entidades.",
      "El bloque de prevención de blanqueo cubre el paquete AML de la UE (Reglamento AMLR, sexta Directiva y la nueva autoridad AMLA) y el Reglamento de transferencias (Travel Rule), que desde 2025 obliga a acompañar las transferencias de criptoactivos con datos de ordenante y beneficiario e impone diligencia reforzada sobre operaciones con carteras autoalojadas por encima de umbrales.",
      "La parte española aterriza todo: reparto de competencias entre CNMV y Banco de España bajo MiCA, registros previos, y obligaciones fiscales del inversor (declaración informativa de criptomonedas en el extranjero e integración en el IRPF). El itinerario termina con un caso práctico: trazar la hoja de ruta de licencia de un CASP y redactar el índice de un white paper conforme a MiCA.",
    ],
    perspectives: [
      {
        lens: "Económica",
        text: "MiCA es un caso de manual del «efecto Bruselas» que describe la profesora Anu Bradford: cuando la UE regula primero y con detalle un mercado global, a las empresas internacionales les sale más barato aplicar el estándar europeo en todas sus operaciones que mantener sistemas de cumplimiento distintos por región —el mismo patrón que ya se vio con el RGPD en protección de datos. Por eso exchanges y emisores de fuera de la UE están adaptando sus productos globales a los requisitos de MiCA aunque solo una parte de sus usuarios sean europeos. El coste de cumplimiento en sí mismo es ya una industria: el gasto en RegTech —herramientas específicas para automatizar KYC, monitorización de transacciones y reporte regulatorio— crece al ritmo que lo hace la propia regulación, y para un CASP pequeño puede ser, en proporción, la partida de coste más alta de todo el negocio.",
      },
      {
        lens: "Legal",
        text: "En sus primeros años de aplicación, la supervisión de MiCA se ha concentrado en lo más tangible —autorización de CASP, régimen de stablecoins— mientras que áreas como el nuevo régimen de abuso de mercado aplicado a criptoactivos (uso de información privilegiada, manipulación de mercado, ahora perseguibles igual que en valores tradicionales) siguen teniendo poco recorrido de casos reales que aclaren cómo se aplicará en la práctica. Un detalle que distingue a MiCA de un folleto de valores tradicional: el white paper de un criptoactivo debe incluir un apartado sobre el impacto ambiental de su mecanismo de consenso —una exigencia de divulgación que no existe en ningún régimen de valores clásico y que responde directamente a la preocupación por el consumo energético de redes como Bitcoin (módulo 1).",
      },
      {
        lens: "Ingeniería",
        text: "Cumplir con MiCA, con la normativa AML nacional y con el RGPD a la vez es, en la práctica, un problema de ingeniería con requisitos que a veces tiran en direcciones opuestas: el RGPD exige poder borrar datos personales; la normativa AML exige conservar registros de operaciones durante años; y la propia inmutabilidad de la blockchain hace que cualquier dato personal escrito directamente on-chain no se pueda borrar nunca, así que la solución de ingeniería estándar es no escribir datos personales en la cadena y guardarlos fuera, dejando solo una referencia (hash) verificable on-chain. Los reguladores europeos avanzan además hacia el reporte estructurado y legible por máquina —formatos estandarizados en vez de PDFs— para que la supervisión de miles de CASP se pueda automatizar en parte, lo que exige que los propios sistemas internos de cumplimiento generen ese reporte en el formato correcto desde el diseño, no como un informe manual de última hora.",
      },
      {
        lens: "Cypherpunk",
        text: "Conviene cerrar este itinerario con la pregunta más incómoda: ¿es un régimen como MiCA la domesticación del proyecto cypherpunk original, o algo compatible con él? Hay lectura para ambas posturas. Quien ve en MiCA una derrota señala que convierte un dinero pensado para moverse sin permiso en un sistema de nuevo mediado por intermediarios autorizados, licencias y KYC —justo lo que Bitcoin nació para evitar. Pero el propio manifiesto de Eric Hughes distinguía con cuidado: pedía que los individuos pudieran elegir revelarse selectivamente, no que gobiernos y empresas no pudieran usar la criptografía para sus propios fines legítimos, siempre que no impidieran a otros hacer lo mismo. Bajo esa lectura, regular a los intermediarios (exchanges, custodios, emisores) y preservar la posibilidad de que un individuo mueva valor de igual a igual sin depender de ninguno de ellos no son necesariamente objetivos contradictorios —aunque en la práctica, cuánto espacio real queda para lo segundo una vez que lo primero se regula a fondo, sigue siendo una pregunta abierta y, para muchos en el sector, la más importante de todo este módulo.",
      },
      {
        lens: "Banca y finanzas",
        text: "Alrededor de MiCA ha crecido un mercado entero de «compliance as a service» para bancos y CASP: consultoras y proveedores especializados en KYC, monitorización de transacciones y reporte a medida para el nuevo régimen, un negocio que apenas existía antes de que hubiera una norma concreta que cumplir. Las aseguradoras también se han movido: pólizas de responsabilidad civil de administradores (D&O) y de indemnización profesional específicas para directivos de un CASP autorizado, un mercado que no existía cuando operar en cripto en Europa era, legalmente, terreno mucho más ambiguo. Y dentro de la banca tradicional, dar servicio a un CASP licenciado exige montar una función de riesgo y cumplimiento dedicada a evaluarlos como categoría de cliente propia —ni un cliente corporativo cualquiera ni una entidad financiera al uso—, con su propio manual de diligencia debida.",
      },
    ],
    concepts: [
      {
        term: "White paper de criptoactivos (MiCA)",
        definition:
          "Documento obligatorio para la oferta pública o admisión a negociación de un criptoactivo, con contenido tasado y responsabilidad del emisor.",
      },
      {
        term: "ART / EMT / «otros»",
        definition:
          "Asset-referenced token (cesta de activos), e-money token (una moneda oficial) y el resto de criptoactivos. Cada categoría tiene un régimen distinto.",
      },
      {
        term: "CASP y pasaporte",
        definition:
          "Proveedor de servicios de criptoactivos autorizado en un Estado miembro que puede operar en toda la UE notificando su actividad transfronteriza.",
      },
      {
        term: "Reverse solicitation",
        definition:
          "Excepción estrecha: un tercero de fuera de la UE puede prestar servicio si el cliente lo solicita por iniciativa propia y exclusiva, sin promoción previa.",
      },
      {
        term: "Travel rule",
        definition:
          "Obligación (Reglamento UE 2023/1113) de transmitir la identidad de ordenante y beneficiario en las transferencias de criptoactivos, sin umbral mínimo.",
      },
      {
        term: "Régimen Piloto DLT",
        definition:
          "Marco temporal de la UE que permite a infraestructuras de mercado (negociación, liquidación) operar con instrumentos financieros tokenizados con exenciones controladas.",
      },
    ],
    quote: {
      text: "Un marco armonizado a escala de la Unión es necesario para especificar un régimen concreto de los criptoactivos y los servicios relacionados que aún no están cubiertos por la legislación de servicios financieros.",
      author: "Reglamento (UE) 2023/1114 (MiCA)",
      source: "Considerandos, Diario Oficial de la UE (2023) — paráfrasis",
    },
    stages: [
      {
        title: "MiCA",
        detail: "Títulos II-VI, medidas de nivel 2/3 y encaje con MiFID II, DLT Pilot y DORA.",
        content: [
          "MiCA se estructura en títulos que conviene recorrer en orden para entender su lógica interna: el Título II regula la oferta pública de «otros criptoactivos» (el white paper obligatorio, las obligaciones de los oferentes), el Título III el régimen específico y más exigente de los asset-referenced tokens, el Título IV el de los e-money tokens, el Título V la autorización y el funcionamiento de los CASP, y el Título VI las normas de abuso de mercado aplicadas por primera vez de forma explícita a los criptoactivos —uso de información privilegiada, manipulación de mercado, divulgación ilícita de información privilegiada, calcadas en gran medida del régimen de valores tradicionales (MAR).",
          "El texto del reglamento es solo el nivel 1; ESMA y la EBA desarrollan medidas de nivel 2 (normas técnicas de regulación, RTS, y de ejecución, ITS, con fuerza vinculante) y de nivel 3 (guías y directrices, que no son formalmente vinculantes pero que en la práctica los supervisores nacionales exigen seguir) que concretan el detalle operativo de cómo se cumple cada obligación del reglamento —desde el formato exacto del white paper hasta los criterios técnicos de custodia de activos de clientes.",
          "MiCA no funciona aislado: los instrumentos financieros tokenizados siguen bajo MiFID II, no bajo MiCA; el Régimen Piloto DLT (Reglamento UE 2022/858) permite a infraestructuras de mercado experimentar con instrumentos financieros tokenizados bajo exenciones temporales y controladas de ciertas normas de MiFID II; y DORA (Reglamento UE 2022/2554) exige a todas las entidades financieras —CASP incluidos— un marco de gestión de riesgo tecnológico y de resiliencia operativa digital, con pruebas de penetración periódicas y notificación obligatoria de incidentes graves.",
        ],
      },
      {
        title: "AML",
        detail: "Paquete AML de la UE, AMLA y Travel Rule para criptoactivos.",
        content: [
          "El paquete de prevención de blanqueo de la UE, en vigor por fases desde 2024-2027, incluye un reglamento (AMLR) directamente aplicable en todos los Estados miembros sin necesidad de trasposición —a diferencia de las directivas AML anteriores, que cada país trasponía a su manera, generando divergencias— y crea la Autoridad Europea contra el Blanqueo de Capitales (AMLA), con sede en Fráncfort, que supervisará directamente a las entidades financieras (incluidos los CASP) de mayor riesgo en toda la Unión desde 2028.",
          "El Reglamento (UE) 2023/1113, la Travel Rule europea, extiende a los criptoactivos la misma lógica que ya existía para las transferencias bancarias: el proveedor que envía una transferencia debe acompañarla de los datos identificativos de quien ordena y de quien recibe, y el proveedor receptor debe verificar esa información antes de poner los fondos a disposición del beneficiario. La diferencia clave con el régimen bancario es que aquí no hay umbral mínimo de importe: se aplica desde el primer céntimo transferido.",
          "El punto más delicado de este marco es su aplicación a las carteras autoalojadas: desde 2025, un CASP que procesa una transferencia hacia o desde una cartera que no gestiona ningún proveedor tiene que aplicar diligencia reforzada por encima de ciertos umbrales —verificar de algún modo razonable que el titular de esa cartera es quien dice ser—, una obligación técnicamente compleja de cumplir con garantías cuando, por definición, no hay ningún proveedor intermediario al otro lado de la operación al que pedir esa verificación.",
        ],
      },
      {
        title: "Clasificación de tokens",
        detail: "ART, EMT, «otros» e instrumentos financieros: cómo se decide.",
        content: [
          "Clasificar un token exige un análisis en cascada, no una intuición: primero se comprueba si el token es, en realidad, un instrumento financiero bajo MiFID II —da derechos de participación en beneficios, de voto societario, o funciona como valor negociable en un mercado regulado— en cuyo caso MiCA no se aplica en absoluto y rige el régimen de valores tradicional, con sus propias exigencias de folleto y de intermediarios autorizados.",
          "Si no es un instrumento financiero, el siguiente filtro es si está referenciado a algo: a una única moneda oficial (e-money token) o a una cesta de monedas, materias primas u otros activos, incluidos otros criptoactivos (asset-referenced token). Un token sin ninguna referencia de valor externa —Bitcoin, Ether, la inmensa mayoría de los tokens de utilidad y de gobernanza— cae en la categoría residual de «otros criptoactivos», con el régimen más ligero de los tres, centrado en la transparencia del white paper más que en la autorización previa o el respaldo de reservas.",
          "Este ejercicio de clasificación no es un trámite burocrático sin consecuencias: determina si hace falta autorización previa del regulador antes de emitir (ART, EMT) o basta con notificar y publicar un white paper (otros criptoactivos), qué requisitos de capital y de reservas aplican, y qué límites operativos —como los topes al volumen de transacciones diarias para EMT de uso masivo, pensados para proteger la política monetaria de la eurozona frente a una stablecoin privada que compitiera de facto con el euro como medio de pago cotidiano.",
        ],
      },
      {
        title: "Cumplimiento normativo",
        detail: "Hoja de ruta de licencia CASP, white paper y obligaciones continuadas.",
        content: [
          "La hoja de ruta para obtener una licencia de CASP empieza mucho antes de presentar la solicitud formal: exige tener ya montada una estructura de gobierno corporativo con responsables identificados de cumplimiento y de gestión de riesgos, un plan de negocio detallado, procedimientos de KYC y AML operativos (no solo documentados sobre el papel), y el capital mínimo exigido según el tipo de servicio —custodia, negociación, asesoramiento— efectivamente disponible, no solo comprometido.",
          "El white paper de un criptoactivo bajo MiCA sigue una estructura obligatoria: información sobre el emisor y el proyecto, derechos y obligaciones asociados al token, la tecnología subyacente, los riesgos —incluidos los de mercado, tecnológicos y regulatorios— y, de forma distintiva frente a un folleto de valores tradicional, una sección sobre el impacto ambiental del mecanismo de consenso usado por la red donde se emite el token. Redactarlo con rigor no es un ejercicio de marketing disfrazado de documento legal: la responsabilidad del emisor por la exactitud de su contenido es real y exigible.",
          "Las obligaciones no terminan con la autorización: un CASP tiene que reportar periódicamente a su supervisor, mantener sus procedimientos de cumplimiento actualizados ante cualquier cambio regulatorio, notificar incidentes de seguridad significativos bajo DORA, y revisar continuamente si sigue operando dentro de los términos exactos de su licencia según el negocio evoluciona —añadir un nuevo servicio no cubierto por la autorización original exige, casi siempre, una ampliación formal de la licencia antes de lanzarlo, no después.",
        ],
      },
    ],
    outcomes: [
      "Clasificar un token y determinar el régimen aplicable en la UE",
      "Enumerar las obligaciones de un CASP y las fases de su autorización",
      "Explicar cómo se cumple la Travel Rule y las reglas AML sobre carteras autoalojadas",
    ],
    videoUrl: null,
    videos: [
      { url: "https://www.youtube.com/watch?v=o8ENz8-aMhQ", source: "ILP Abogados", lang: "es" },
      { url: "https://www.youtube.com/watch?v=w9TNbB4IoBQ", source: "Universidad de Deusto", lang: "es" },
    ],
    bibliography: [
      {
        title: "Reglamento (UE) 2023/1114 relativo a los mercados de criptoactivos (MiCA)",
        author: "Parlamento Europeo y Consejo",
        year: 2023,
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R1114",
      },
      {
        title: "MiCA — medidas de nivel 2 y 3",
        author: "ESMA",
        year: 2025,
        publisher: "European Securities and Markets Authority",
        url: "https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica",
      },
      {
        title: "Reglamento (UE) 2023/1113 sobre información en las transferencias de fondos y criptoactivos",
        author: "Parlamento Europeo y Consejo",
        year: 2023,
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R1113",
      },
      {
        title: "Régimen Piloto DLT — Reglamento (UE) 2022/858",
        author: "Parlamento Europeo y Consejo",
        year: 2022,
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32022R0858",
      },
      {
        title: "DORA — Reglamento (UE) 2022/2554 de resiliencia operativa digital",
        author: "Parlamento Europeo y Consejo",
        year: 2022,
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32022R2554",
      },
      {
        title: "Criptoactivos: MiCA, registros e información al inversor",
        author: "CNMV",
        year: 2025,
        publisher: "Comisión Nacional del Mercado de Valores",
        url: "https://www.cnmv.es/portal/Inversor/Criptoactivos.aspx",
      },
      {
        title: "The Brussels Effect: How the European Union Rules the World",
        author: "Anu Bradford",
        year: 2020,
        publisher: "Oxford University Press",
        url: "https://global.oup.com/academic/product/the-brussels-effect-9780190088583",
      },
      {
        title: "A Cypherpunk's Manifesto",
        author: "Eric Hughes",
        year: 1993,
        publisher: "activism.net",
        url: "https://www.activism.net/cypherpunk/manifesto.html",
      },
    ],
  },
];

/**
 * Subtemas y ramificaciones de cada lección/etapa (en `academy-subtopics.ts`
 * para no hacer este archivo inmanejable), indexados por slug y posición.
 */
/** Orden de los módulos de Fundamentals: de lo conceptual a lo práctico. */
const MODULE_ORDER = [
  "money-bitcoin",
  "cryptography",
  "blockchain",
  "custody",
  "ethereum",
  "smart-contracts",
  "scaling",
  "ecosystems",
  "defi",
  "tokenization",
  "regulation",
  "building",
];

/** Duración de los módulos del currículo base tras añadir sus lecciones nuevas. */
const DURATION: Record<string, string> = {
  "money-bitcoin": "4 h",
  blockchain: "4 h",
  ethereum: "4 h",
  "smart-contracts": "4 h",
  defi: "5 h",
  tokenization: "4 h",
  regulation: "4 h",
  building: "6 h",
};

/** Puntos de Passport de los módulos nuevos (los del currículo base no cambian). */
const NEW_MODULE_POINTS = 10;

const allModules: BaseModule[] = [
  ...baseModules,
  ...newModules.map((m) => ({ ...m, number: 0, points: NEW_MODULE_POINTS })),
];

export const modules: Module[] = MODULE_ORDER.map((slug, i) => {
  const m = allModules.find((x) => x.slug === slug);
  if (!m) throw new Error(`Módulo «${slug}» no encontrado`);
  const { lessons: summaries, ...info } = moduleInfo[slug];
  const lessons = m.lessons.map((l, idx) => ({
    ...l,
    ...lessonDidactics[slug]?.[l.title],
    summary: l.summary ?? summaries?.[l.title],
    subtopics: moduleSubtopics[slug]?.[idx] ?? l.subtopics,
  }));
  return {
    ...m,
    ...info,
    number: i + 1,
    duration: DURATION[slug] ?? m.duration,
    caseStudy: m.caseStudy ?? caseStudies[slug],
    lessons: withDeep(slug, withExtraLessons(slug, lessons)),
  };
});

export const tracks: Track[] = [...baseTracks, ...newTracks].map((t) => ({
  ...t,
  ...trackInfo[t.slug],
  // Las etapas nuevas van al final: el progreso se guarda por índice de etapa.
  stages: withDeep(`track:${t.slug}`, [
    ...t.stages.map((st, i) => ({
      ...st,
      ...stageDidactics[t.slug]?.[st.title],
      subtopics: trackSubtopics[t.slug]?.[i] ?? st.subtopics,
    })),
    ...(extraStages[t.slug] ?? []),
  ]),
}));

export const certifications: Certification[] = [
  {
    slug: "fundamentals",
    title: "SSBA Blockchain Fundamentals",
    requirement: "Aprueba el examen de todos los módulos de Fundamentals.",
    points: 80,
    partner: "Smart Degrees",
    onChain: true,
  },
  {
    slug: "defi",
    title: "Certificado SSBA en DeFi",
    requirement: "Completa el itinerario DeFi y su proyecto final.",
    points: 120,
  },
  {
    slug: "developer",
    title: "Certificado SSBA en Desarrollo blockchain",
    requirement: "Completa el itinerario Desarrollo y despliega una dApp.",
    points: 150,
  },
  {
    slug: "token-engineering",
    title: "Certificado SSBA en Ingeniería de tokens",
    requirement: "Completa el itinerario Ingeniería de tokens y su simulación final.",
    points: 120,
  },
  {
    slug: "business",
    title: "Certificado SSBA en Blockchain para negocio",
    requirement: "Completa el itinerario Negocio y su caso de negocio.",
    points: 80,
  },
  {
    slug: "legal",
    title: "Certificado SSBA en Derecho cripto y cumplimiento",
    requirement: "Completa el itinerario Legal y su memo de clasificación.",
    points: 120,
  },
  {
    slug: "bitcoin",
    title: "Certificado SSBA en Protocolo Bitcoin",
    requirement: "Completa el itinerario Bitcoin y monta tu nodo y tu canal de Lightning.",
    points: 120,
  },
  {
    slug: "security",
    title: "Certificado SSBA en Seguridad de smart contracts",
    requirement: "Completa el itinerario Seguridad y su auditoría final.",
    points: 150,
  },
  {
    slug: "institutional",
    title: "Certificado SSBA en Activos digitales y finanzas institucionales",
    requirement: "Completa el itinerario Finanzas institucionales y su informe para el comité de riesgos.",
    points: 120,
  },
  {
    slug: "zero-knowledge",
    title: "Certificado SSBA en Conocimiento cero",
    requirement: "Completa el itinerario Conocimiento cero y su circuito verificado en la cadena.",
    points: 150,
  },
];

// Helpers
export const getModule = (slug: string) => modules.find((m) => m.slug === slug);
export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug);
export const totalModulePoints = modules.reduce((s, m) => s + m.points, 0);
export const totalHours = modules.length; // aproximado para stats
