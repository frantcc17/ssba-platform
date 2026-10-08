import type { Module } from "@/lib/academy";

/**
 * Ilustración representativa de cada módulo/itinerario. 16:9.
 *
 * Donde existe un logo oficial de uso libre para referencia editorial, se usa
 * ese logo (sin alterar sus colores) sobre una tarjeta blanca:
 *  - Bitcoin: dominio público (bitcoin.org / Wikimedia Commons).
 *  - Ethereum: dominio público (ethereum.org / Wikimedia Commons).
 *  - Chainlink: brand kit oficial (chain.link/brand-assets).
 *  - Solidity: logo bajo CC-BY-4.0 (github.com/ethereum/solidity/docs/logo.svg).
 *  - Emblema de la UE: dominio público, uso permitido para indicar un vínculo
 *    con la legislación europea (aquí, MiCA) sin sugerir respaldo oficial.
 * Para el resto de módulos (sin un logo de una única marca clara: Blockchain,
 * Tokenization, Building) se mantiene la ilustración SVG propia en línea.
 */

const logoArt: Partial<Record<Module["illustration"], { src: string; alt: string; label: string }>> = {
  money: { src: "/logos/bitcoin.svg", alt: "Bitcoin", label: "Bitcoin" },
  "world-computer": { src: "/logos/ethereum.svg", alt: "Ethereum", label: "Ethereum" },
  contract: { src: "/logos/solidity.svg", alt: "Solidity", label: "Solidity" },
  defi: { src: "/logos/chainlink.svg", alt: "Chainlink", label: "Chainlink" },
  regulation: { src: "/logos/eu-flag.svg", alt: "Unión Europea", label: "Unión Europea · MiCA" },
};

const C = {
  cyan: "#57d9e0",
  amber: "#ffb020",
  blue: "#3b6bff",
  line: "rgba(87,217,224,.35)",
  faint: "rgba(255,255,255,.12)",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 270" className="h-full w-full" role="img" aria-hidden>
      <rect width="480" height="270" fill="#0d1b36" />
      {children}
    </svg>
  );
}

const art: Record<Module["illustration"], React.ReactNode> = {
  money: (
    <Frame>
      <circle cx="180" cy="135" r="62" fill="none" stroke={C.amber} strokeWidth="3" />
      <text x="180" y="152" textAnchor="middle" fontSize="56" fill={C.amber} fontFamily="monospace">
        ₿
      </text>
      <g stroke={C.line} strokeWidth="2">
        <line x1="250" y1="135" x2="430" y2="135" />
        <circle cx="300" cy="135" r="5" fill={C.cyan} />
        <circle cx="360" cy="135" r="5" fill={C.cyan} />
        <circle cx="420" cy="135" r="5" fill={C.cyan} />
      </g>
      <text x="340" y="180" textAnchor="middle" fontSize="14" fill={C.faint} fontFamily="monospace">
        21,000,000
      </text>
    </Frame>
  ),
  chain: (
    <Frame>
      {[70, 170, 270, 370].map((x, i) => (
        <g key={x}>
          <rect x={x} y="100" width="70" height="70" rx="8" fill="none" stroke={i === 3 ? C.amber : C.cyan} strokeWidth="3" />
          <line x1={x + 12} y1="120" x2={x + 58} y2="120" stroke={C.faint} strokeWidth="4" />
          <line x1={x + 12} y1="135" x2={x + 58} y2="135" stroke={C.faint} strokeWidth="4" />
          <line x1={x + 12} y1="150" x2={x + 44} y2="150" stroke={C.faint} strokeWidth="4" />
          {i < 3 && <line x1={x + 70} y1="135" x2={x + 100} y2="135" stroke={C.line} strokeWidth="3" />}
        </g>
      ))}
      <text x="240" y="215" textAnchor="middle" fontSize="13" fill={C.faint} fontFamily="monospace">
        block n-1 → block n → block n+1
      </text>
    </Frame>
  ),
  "world-computer": (
    <Frame>
      <polygon points="240,70 300,135 240,200 180,135" fill="none" stroke={C.cyan} strokeWidth="3" />
      <polygon points="240,95 280,135 240,175 200,135" fill={C.blue} opacity="0.4" />
      <g stroke={C.line} strokeWidth="2">
        <line x1="240" y1="70" x2="240" y2="30" />
        <line x1="300" y1="135" x2="360" y2="135" />
        <line x1="180" y1="135" x2="120" y2="135" />
        <line x1="240" y1="200" x2="240" y2="240" />
      </g>
      {[[240, 24], [368, 135], [112, 135], [240, 246]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={C.amber} />
      ))}
      <text x="240" y="139" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="monospace">
        EVM
      </text>
    </Frame>
  ),
  contract: (
    <Frame>
      <rect x="150" y="45" width="180" height="180" rx="10" fill="none" stroke={C.cyan} strokeWidth="3" />
      {[70, 92, 114, 136, 158, 180].map((y, i) => (
        <line key={y} x1="172" y1={y} x2={i % 2 ? 290 : 308} y2={y} stroke={C.faint} strokeWidth="5" />
      ))}
      <circle cx="330" cy="205" r="26" fill="#0d1b36" stroke={C.amber} strokeWidth="3" />
      <path d="M322 205 l6 6 l12 -14" fill="none" stroke={C.amber} strokeWidth="3" />
      <text x="240" y="250" textAnchor="middle" fontSize="13" fill={C.faint} fontFamily="monospace">
        if (condición) → ejecuta
      </text>
    </Frame>
  ),
  defi: (
    <Frame>
      <circle cx="160" cy="135" r="48" fill="none" stroke={C.cyan} strokeWidth="3" />
      <circle cx="320" cy="135" r="48" fill="none" stroke={C.amber} strokeWidth="3" />
      <path d="M205 118 C 250 100, 270 100, 300 118" fill="none" stroke={C.line} strokeWidth="3" markerEnd="url(#a)" />
      <path d="M300 152 C 260 170, 240 170, 205 152" fill="none" stroke={C.line} strokeWidth="3" markerEnd="url(#a)" />
      <defs>
        <marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={C.line} />
        </marker>
      </defs>
      <text x="160" y="140" textAnchor="middle" fontSize="16" fill="#fff" fontFamily="monospace">x</text>
      <text x="320" y="140" textAnchor="middle" fontSize="16" fill="#fff" fontFamily="monospace">y</text>
      <text x="240" y="220" textAnchor="middle" fontSize="14" fill={C.faint} fontFamily="monospace">x · y = k</text>
    </Frame>
  ),
  tokenization: (
    <Frame>
      <rect x="60" y="95" width="90" height="80" rx="6" fill="none" stroke={C.faint} strokeWidth="3" />
      <text x="105" y="142" textAnchor="middle" fontSize="30">🏛️</text>
      <line x1="155" y1="135" x2="215" y2="135" stroke={C.line} strokeWidth="3" markerEnd="url(#t)" />
      <defs>
        <marker id="t" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={C.line} />
        </marker>
      </defs>
      {[[250, 100], [300, 100], [350, 100], [250, 150], [300, 150], [350, 150], [400, 100], [400, 150]].map(
        ([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="16" fill="none" stroke={i === 0 ? C.amber : C.cyan} strokeWidth="3" />
        ),
      )}
      <text x="240" y="215" textAnchor="middle" fontSize="13" fill={C.faint} fontFamily="monospace">
        1 activo → n participaciones on-chain
      </text>
    </Frame>
  ),
  regulation: (
    <Frame>
      <path d="M240 55 L300 80 L300 140 C300 185 273 210 240 222 C207 210 180 185 180 140 L180 80 Z" fill="none" stroke={C.cyan} strokeWidth="3" />
      <text x="240" y="150" textAnchor="middle" fontSize="40" fill={C.amber}>§</text>
      <g stroke={C.line} strokeWidth="2">
        <circle cx="240" cy="140" r="70" fill="none" strokeDasharray="4 6" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={240 + 70 * Math.cos(a)} cy={140 + 70 * Math.sin(a)} r="4" fill={C.amber} />;
      })}
      <text x="240" y="245" textAnchor="middle" fontSize="13" fill={C.faint} fontFamily="monospace">MiCA · AML · MiFID II</text>
    </Frame>
  ),
  building: (
    <Frame>
      <rect x="70" y="70" width="150" height="130" rx="8" fill="none" stroke={C.faint} strokeWidth="2" />
      <text x="86" y="100" fontSize="13" fill={C.cyan} fontFamily="monospace">$ forge test</text>
      <text x="86" y="124" fontSize="13" fill={C.faint} fontFamily="monospace">[PASS] test_A</text>
      <text x="86" y="146" fontSize="13" fill={C.faint} fontFamily="monospace">[PASS] test_B</text>
      <text x="86" y="168" fontSize="13" fill={C.amber} fontFamily="monospace">2 passed</text>
      <g stroke={C.line} strokeWidth="3">
        <line x1="225" y1="135" x2="270" y2="135" markerEnd="url(#b)" />
      </g>
      <defs>
        <marker id="b" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={C.line} />
        </marker>
      </defs>
      <polygon points="330,80 390,80 410,135 390,190 330,190 310,135" fill="none" stroke={C.cyan} strokeWidth="3" />
      <text x="360" y="140" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="monospace">deploy</text>
    </Frame>
  ),
};

export function ModuleIllustration({
  kind,
  className,
}: {
  kind: Module["illustration"];
  className?: string;
}) {
  const logo = logoArt[kind];
  return (
    <div className={className}>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl">
        {logo ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 border border-slate-200 bg-white p-8">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG local, tamaño variable */}
            <img src={logo.src} alt={logo.alt} className="max-h-20 w-auto object-contain" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {logo.label}
            </span>
          </div>
        ) : (
          art[kind]
        )}
      </div>
    </div>
  );
}
