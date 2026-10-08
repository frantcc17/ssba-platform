/**
 * SSBA Research: divisiones e informes.
 * Estructura editable desde un único sitio.
 */

export type Division = {
  slug: string;
  title: string;
  summary: string;
  lines: string[];
  status: "Activa" | "En formación";
};

export type Report = {
  slug: string;
  title: string;
  year: number;
  division: string;
  status: "Publicado" | "En preparación" | "Planificado";
  pages: number;
  abstract: string;
  sections: string[];
  authors: { students: number; professors: number; professionals: number };
};

export const divisions: Division[] = [
  {
    slug: "digital-assets",
    title: "Digital Assets",
    summary: "Mercados, custodia y estructura de los activos digitales.",
    lines: ["Microestructura de mercado on-chain", "Custodia institucional", "ETFs y vehículos regulados"],
    status: "Activa",
  },
  {
    slug: "tokenization",
    title: "Tokenization",
    summary: "Llevar activos del mundo real a la cadena.",
    lines: ["Inmobiliario tokenizado", "Deuda y renta fija on-chain", "Estándares de tokenización"],
    status: "Activa",
  },
  {
    slug: "defi",
    title: "DeFi",
    summary: "Protocolos, riesgos y diseño de mercados descentralizados.",
    lines: ["Riesgo en protocolos de lending", "Diseño de AMMs", "MEV y ejecución"],
    status: "Activa",
  },
  {
    slug: "regulation",
    title: "Regulation",
    summary: "El marco legal de los activos digitales en Europa.",
    lines: ["Implementación de MiCA", "AML/KYC on-chain", "Clasificación de tokens"],
    status: "Activa",
  },
  {
    slug: "cbdcs",
    title: "CBDCs",
    summary: "Monedas digitales de banco central.",
    lines: ["Diseño del euro digital", "Privacidad vs trazabilidad", "Impacto en la banca"],
    status: "En formación",
  },
  {
    slug: "infrastructure",
    title: "Blockchain Infrastructure",
    summary: "Escalabilidad, disponibilidad de datos e interoperabilidad.",
    lines: ["Rollups y L2", "Data availability", "Puentes e interoperabilidad"],
    status: "En formación",
  },
  {
    slug: "ai-blockchain",
    title: "AI × Blockchain",
    summary: "La intersección entre IA y sistemas descentralizados.",
    lines: ["Agentes autónomos on-chain", "Verificabilidad de modelos", "Datos descentralizados"],
    status: "En formación",
  },
  {
    slug: "token-engineering",
    title: "Token Engineering",
    summary: "Diseño de incentivos, gobernanza y economías on-chain.",
    lines: ["Diseño de mecanismos", "Simulación de agentes", "Sybil resistance"],
    status: "En formación",
  },
  {
    slug: "economics",
    title: "Blockchain Economics",
    summary: "Modelos económicos de los protocolos.",
    lines: ["Política monetaria de protocolos", "Captura de valor", "Mercados de tarifas"],
    status: "En formación",
  },
];

export const reports: Report[] = [
  {
    slug: "state-of-tokenization-spain-2027",
    title: "The State of Tokenization in Spain 2027",
    year: 2027,
    division: "Tokenization",
    status: "En preparación",
    pages: 40,
    abstract:
      "Un análisis del estado de la tokenización de activos en España: marco regulatorio, casos reales, barreras de adopción y proyecciones a medio plazo.",
    sections: [
      "Panorama global de la tokenización",
      "Marco regulatorio: MiCA en España",
      "Casos de uso en el mercado español",
      "Barreras y oportunidades de adopción",
      "Proyecciones 2027–2030",
    ],
    authors: { students: 8, professors: 2, professionals: 3 },
  },
  {
    slug: "euro-digital-espana",
    title: "El Euro Digital: implicaciones para España",
    year: 2027,
    division: "CBDCs",
    status: "Planificado",
    pages: 30,
    abstract:
      "Estudio sobre el diseño del euro digital y su posible impacto en la banca, la privacidad y la inclusión financiera en España.",
    sections: [
      "Qué es una CBDC",
      "Diseño del euro digital",
      "Privacidad y trazabilidad",
      "Impacto en la banca comercial",
    ],
    authors: { students: 6, professors: 2, professionals: 2 },
  },
];

export const getDivision = (slug: string) => divisions.find((d) => d.slug === slug);
export const getReport = (slug: string) => reports.find((r) => r.slug === slug);

export type BiblioEntry = {
  title: string;
  source: string;
  year: number;
  topic: "Blockchain" | "DeFi" | "Regulación" | "CBDCs";
  url: string;
};

/**
 * Bibliografía de referencia para los grupos de Research: papers e informes
 * de bancos centrales e instituciones internacionales sobre blockchain,
 * DeFi, regulación y CBDCs. Lista curada a mano; añade aquí cada nueva
 * referencia que se use en un report.
 */
export const bibliography: BiblioEntry[] = [
  {
    title: "Central Bank Digital Currencies: Foundational Principles and Core Features",
    source: "Bank for International Settlements (BIS)",
    year: 2020,
    topic: "CBDCs",
    url: "https://www.bis.org/publ/othp33.htm",
  },
  {
    title: "The Financial Stability Risks of Decentralised Finance",
    source: "Financial Stability Board (FSB)",
    year: 2023,
    topic: "DeFi",
    url: "https://www.fsb.org/2023/02/the-financial-stability-risks-of-decentralised-finance/",
  },
  {
    title: "Global Regulatory Framework for Crypto-asset Activities",
    source: "Financial Stability Board (FSB)",
    year: 2023,
    topic: "Regulación",
    url: "https://www.fsb.org/2023/07/fsb-global-regulatory-framework-for-crypto-asset-activities/",
  },
  {
    title: "El euro digital",
    source: "Banco Central Europeo (BCE)",
    year: 2026,
    topic: "CBDCs",
    url: "https://www.ecb.europa.eu/euro/digital_euro/html/index.en.html",
  },
  {
    title: "Money and Payments: The U.S. Dollar in the Age of Digital Transformation",
    source: "Federal Reserve",
    year: 2022,
    topic: "CBDCs",
    url: "https://www.federalreserve.gov/publications/files/money-and-payments-20220120.pdf",
  },
  {
    title: "Distributed Ledger Technology and Blockchain",
    source: "World Bank Group",
    year: 2017,
    topic: "Blockchain",
    url: "https://documents.worldbank.org/en/publication/documents-reports/documentdetail/177911513714062215/distributed-ledger-technology-and-blockchain",
  },
];
