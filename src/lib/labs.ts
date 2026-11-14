/**
 * Categorías de SSBA Labs: cada grupo de proyecto (WorkGroup kind "project")
 * pertenece a un ecosistema. `slug` es lo que se guarda en WorkGroup.category.
 * Los logos viven en public/logos (Solana y Stellar: Simple Icons, CC0).
 */
export type LabEcosystem = {
  slug: string;
  title: string;
  short: string;
  logo: string;
  color: string;
  summary: string;
};

export const labEcosystems: LabEcosystem[] = [
  {
    slug: "evm",
    title: "Ecosistema EVM",
    short: "EVM",
    logo: "/logos/ethereum.svg",
    color: "#627eea",
    summary:
      "Ethereum y las cadenas compatibles con la EVM (Arbitrum, Optimism, Base, Polygon…): Solidity, smart contracts, DeFi y tokens.",
  },
  {
    slug: "solana",
    title: "Ecosistema Solana",
    short: "Solana",
    logo: "/logos/solana.svg",
    color: "#9945ff",
    summary:
      "Programas en Rust con Anchor sobre una cadena de alto rendimiento y comisiones mínimas: pagos, consumo, DePIN y trading.",
  },
  {
    slug: "stellar",
    title: "Ecosistema Stellar",
    short: "Stellar",
    logo: "/logos/stellar.svg",
    color: "#7d00ff",
    summary:
      "Pagos transfronterizos, stablecoins y activos tokenizados, con smart contracts en Soroban (Rust).",
  },
];

export const getLabEcosystem = (slug: string) => labEcosystems.find((e) => e.slug === slug);
