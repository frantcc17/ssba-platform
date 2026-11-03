/**
 * Partners del ecosistema SSBA.
 * `logo` apunta a un archivo en /public/partners; si es null se muestra el
 * nombre como wordmark de texto (hasta tener el logo oficial).
 * `tier` es la división en la que aparece en About → Partners.
 */
export type PartnerTier =
  | "education"
  | "industry"
  | "protocol"
  | "community"
  | "events"
  | "talent"
  | "research"
  | "institutional"
  | "technology";

export type Partner = {
  name: string;
  label: string;
  logo: string | null;
  tier: PartnerTier;
  /** Una o dos frases: qué es y qué aporta. */
  description: string;
  /** Web oficial. Sin ella, la ficha no muestra enlace. */
  url?: string;
  /** Oculto temporalmente: no aparece en ningún sitio ni cuenta en el total. */
  hidden?: boolean;
};

/** Divisiones del modelo de partners, en el orden en que se muestran. */
export const partnerTiers: { id: PartnerTier; title: string; text: string }[] = [
  { id: "education", title: "Education Partner", text: "Aporta contenido y formación." },
  { id: "industry", title: "Industry Partner", text: "Empresas del sector." },
  { id: "protocol", title: "Protocol Partner", text: "Protocolos del ecosistema." },
  { id: "community", title: "Community Partner", text: "Comunidades y asociaciones de estudiantes." },
  { id: "events", title: "Event Partner", text: "Congresos y eventos del sector." },
  { id: "talent", title: "Talent Partner", text: "Empleo y redes profesionales." },
  { id: "research", title: "Research Partner", text: "Universidades y think tanks." },
  { id: "institutional", title: "Institutional Partner", text: "Asociaciones y organismos." },
  { id: "technology", title: "Technology Partner", text: "Empresas tecnológicas." },
];

const allPartners: Partner[] = [
  {
    name: "La Familia",
    label: "Comunidad",
    logo: "/partners/la-familia.png",
    tier: "community",
    description:
      "La comunidad de Solana en España: eventos en Madrid, hackathons y networking para builders y founders.",
    url: "https://lafamilia.so",
  },
  {
    name: "MERGE",
    label: "Evento",
    logo: "/partners/merge.png",
    tier: "events",
    description:
      "Congreso de referencia sobre blockchain, Web3 e innovación digital, con su gran edición anual en Madrid.",
    url: "https://www.mmerge.io",
  },
  {
    name: "European Blockchain Convention",
    label: "Evento",
    logo: "/partners/ebc.png",
    tier: "events",
    description:
      "Conferencia nacida en Barcelona en 2018 que reúne a founders, inversores, reguladores y desarrolladores de toda Europa.",
    url: "https://eblockchainconvention.com",
  },
  {
    name: "CryptoDays",
    label: "Evento",
    logo: "/partners/cryptodays.png",
    tier: "events",
    description:
      "Agencia Web3 que organiza meetups y eventos de blockchain en Madrid, Barcelona y el resto de España, y hace crecer comunidades del sector.",
    url: "https://cryptodays.xyz",
  },
  {
    name: "Mad Bitcoin Summit",
    label: "Evento",
    logo: "/partners/mad-bitcoin-summit.png",
    tier: "events",
    description:
      "Encuentro dedicado a Bitcoin en Madrid, con charlas, debates y networking para la comunidad bitcoiner.",
    url: "https://madbitcoinsummit.com",
  },
  {
    name: "Luxembourg Blockchain Week",
    label: "Evento",
    logo: "/partners/luxembourg-blockchain-week.png",
    tier: "events",
    description:
      "Semana dedicada a las finanzas y el dinero del futuro en uno de los centros financieros de la UE: tokenización, fondos, infraestructura de mercado y regulación.",
    url: "https://www.blockchainweek.lu",
  },
  {
    name: "Ibiza Tech Forum",
    label: "Evento",
    logo: "/partners/ibiza-tech-forum.png",
    tier: "events",
    description:
      "Foro de innovación que reúne cada primavera en Ibiza a startups, inversores y líderes tecnológicos.",
    url: "https://ibizatechforum.com",
  },
  {
    name: "Bit2Me",
    label: "Industria",
    logo: "/partners/bit2me.png",
    tier: "industry",
    description:
      "Exchange de criptoactivos español, con su propia academia de formación gratuita, Bit2Me Academy.",
    url: "https://bit2me.com",
  },
  {
    name: "BSV Blockchain",
    label: "Protocolo",
    logo: "/partners/bsv.png",
    tier: "protocol",
    description:
      "Asociación que impulsa la blockchain BSV, centrada en la escalabilidad y en la adopción empresarial.",
    url: "https://bsvblockchain.org",
  },
  {
    name: "Paris Blockchain Week",
    label: "Evento",
    logo: "/partners/paris-blockchain-week.png",
    tier: "events",
    description:
      "Uno de los grandes encuentros europeos de blockchain y activos digitales, celebrado cada año en París.",
    url: "https://www.parisblockchainweek.com",
  },
  {
    name: "ESBC · Europe Students Blockchain Coalition",
    label: "Comunidad",
    logo: "/partners/esbc.png",
    tier: "community",
    description:
      "Coalición que coordina las asociaciones universitarias de blockchain de Europa.",
    url: "https://x.com/esbcoalition",
  },
  {
    name: "SBAN · Student Blockchain Association Netherlands",
    label: "Comunidad",
    logo: "/partners/sban.png",
    tier: "community",
    description:
      "La federación de las asociaciones universitarias de blockchain de Países Bajos, con grupos en Ámsterdam, Rotterdam, Delft, Eindhoven o Twente, impulsada por Bitvavo.",
  },
  {
    name: "BSAI",
    label: "Comunidad",
    logo: "/partners/bsai.png",
    tier: "community",
    description: "Comunidad blockchain aliada de SSBA.",
  },
  {
    name: "Bitvavo",
    label: "Industria",
    logo: "/partners/bitvavo.png",
    tier: "industry",
    description:
      "Exchange de criptoactivos con sede en Países Bajos, uno de los mayores de Europa.",
    url: "https://bitvavo.com",
  },
  {
    name: "Web3 Jobs",
    label: "Empleo",
    logo: "/partners/web3-jobs.png",
    tier: "talent",
    description:
      "Portal de empleo con ofertas de Web3, cripto y blockchain seleccionadas cada semana.",
    url: "https://myweb3jobs.com",
  },
  {
    name: "Bondex",
    label: "Empleo",
    logo: "/partners/bondex.png",
    tier: "talent",
    description:
      "Red profesional Web3 que combina bolsa de empleo, credenciales verificables y comunidad.",
    url: "https://bondex.app",
  },
  {
    name: "Smart Degrees",
    label: "Educación",
    logo: "/partners/smart-degrees.png",
    tier: "education",
    description:
      "Startup española que registra títulos académicos en blockchain; con ella la UC3M emitió en 2018 los primeros títulos universitarios certificados así.",
    url: "https://smartdegrees.es",
  },
  {
    name: "Ethereum España",
    label: "Comunidad",
    logo: "/partners/ethereum-espana.png",
    tier: "community",
    description:
      "Comunidad de Ethereum en España: builders, desarrolladores y divulgación del ecosistema.",
  },
  {
    name: "BEST Madrid Carlos III",
    label: "Comunidad",
    logo: "/partners/best-madrid-carlos-iii.png",
    tier: "community",
    description:
      "Grupo local en la UC3M de BEST (Board of European Students of Technology), la red europea que conecta a estudiantes de tecnología, empresas y universidades.",
    url: "https://best.eu.org",
    hidden: true,
  },
];

export const partners: Partner[] = allPartners.filter((p) => !p.hidden);
