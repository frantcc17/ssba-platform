/**
 * Partners del ecosistema SSBA.
 * `logo` apunta a un archivo en /public/partners; si es null se muestra el
 * nombre como wordmark de texto (hasta tener el logo oficial).
 */
export type Partner = {
  name: string;
  label: string;
  logo: string | null;
  url?: string;
};

export const partners: Partner[] = [
  { name: "La Familia", label: "Comunidad", logo: "/partners/la-familia.png" },
  { name: "MERGE", label: "Evento", logo: "/partners/merge.png" },
  { name: "European Blockchain Convention", label: "Evento", logo: "/partners/ebc.png" },
  { name: "Bit2Me", label: "Industria", logo: "/partners/bit2me.png" },
  { name: "BSV Blockchain", label: "Protocolo", logo: "/partners/bsv.png" },
  { name: "Paris Blockchain Week", label: "Evento", logo: "/partners/paris-blockchain-week.png" },
  { name: "ESBC · Europe Students Blockchain Coalition", label: "Comunidad", logo: "/partners/esbc.png" },
  { name: "Bitvavo", label: "Industria", logo: "/partners/bitvavo.png" },
  { name: "Web3 Jobs", label: "Empleo", logo: "/partners/web3-jobs.png" },
  { name: "Bondex", label: "Empleo", logo: "/partners/bondex.png" },
  { name: "Smart Degrees", label: "Educación", logo: "/partners/smart-degrees.png" },
  { name: "Ethereum España", label: "Comunidad", logo: "/partners/ethereum-espana.png" },
  { name: "BEST Madrid Carlos III", label: "Comunidad", logo: "/partners/best-madrid-carlos-iii.png" },
];
