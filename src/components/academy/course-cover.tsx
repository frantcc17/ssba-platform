/**
 * Portadas ilustradas de los cursos de SSBA Academy: una escena propia por
 * módulo, itinerario y por el curso Fundamentals, que representa su contenido
 * (no una imagen genérica). SVG en línea con la paleta de marca: se pinta en
 * el servidor, pesa unos pocos KB y escala a cualquier tamaño.
 *
 * El logo de Bitcoin (dominio público, bitcoin.org) se usa en la moneda del
 * módulo 01; el resto son ilustraciones originales.
 */

type CoverKey =
  | "module:money-bitcoin"
  | "module:blockchain"
  | "module:ethereum"
  | "module:smart-contracts"
  | "module:defi"
  | "module:tokenization"
  | "module:regulation"
  | "module:building"
  | "track:developer"
  | "track:defi"
  | "track:token-engineering"
  | "track:business"
  | "track:legal"
  | "module:cryptography"
  | "module:custody"
  | "module:scaling"
  | "module:ecosystems"
  | "track:bitcoin"
  | "track:security"
  | "track:institutional"
  | "track:zero-knowledge"
  | "course:fundamentals";

export const P = {
  navy: "#0d1b36",
  white: "#ffffff",
  cyan: "#57d9e0",
  violet: "#a48bff",
  violetDeep: "#7c5cff",
  vermilion: "#ff6a45",
  amber: "#ffb020",
  btc: "#f7931a",
  green: "#3ddc97",
  gold: "#ffcc00",
  euBlue: "#2f5fd0",
};

export const mono = { fontFamily: "var(--font-plex-mono), ui-monospace, monospace" };

/** Fondo común: navy, rejilla de puntos y dos halos del color del curso. */
export function Frame({
  id,
  label,
  accent,
  accent2,
  caption,
  children,
}: {
  id: string;
  label: string;
  accent: string;
  accent2: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <svg viewBox="0 0 480 270" className="block h-full w-full" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`${id}-a`} cx="80%" cy="15%" r="75%">
          <stop offset="0" stopColor={accent} stopOpacity="0.38" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-b`} cx="5%" cy="100%" r="65%">
          <stop offset="0" stopColor={accent2} stopOpacity="0.28" />
          <stop offset="1" stopColor={accent2} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill={P.white} fillOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="480" height="270" fill={P.navy} />
      <rect width="480" height="270" fill={`url(#${id}-dots)`} />
      <rect width="480" height="270" fill={`url(#${id}-a)`} />
      <rect width="480" height="270" fill={`url(#${id}-b)`} />
      {children}
      <text x="22" y="252" fontSize="11" fill={P.white} fillOpacity="0.55" letterSpacing="1" style={mono}>
        {caption}
      </text>
    </svg>
  );
}

/** Cubo isométrico (bloques, capas). */
export function Cube({ cx, cy, a, top, left, right }: { cx: number; cy: number; a: number; top: string; left: string; right: string }) {
  const w = a * 0.87;
  return (
    <g>
      <polygon points={`${cx},${cy - a} ${cx + w},${cy - a / 2} ${cx},${cy} ${cx - w},${cy - a / 2}`} fill={top} />
      <polygon points={`${cx - w},${cy - a / 2} ${cx},${cy} ${cx},${cy + a} ${cx - w},${cy + a / 2}`} fill={left} />
      <polygon points={`${cx},${cy} ${cx + w},${cy - a / 2} ${cx + w},${cy + a / 2} ${cx},${cy + a}`} fill={right} />
    </g>
  );
}

/** Placa isométrica (capa de una pila): rombo superior de semiejes w×d y grosor t. */
function Slab({ cx, cy, w, d, t, top, side, front }: { cx: number; cy: number; w: number; d: number; t: number; top: string; side: string; front: string }) {
  return (
    <g>
      <polygon points={`${cx - w},${cy} ${cx},${cy + d / 2} ${cx},${cy + d / 2 + t} ${cx - w},${cy + t}`} fill={side} />
      <polygon points={`${cx},${cy + d / 2} ${cx + w},${cy} ${cx + w},${cy + t} ${cx},${cy + d / 2 + t}`} fill={front} />
      <polygon points={`${cx},${cy - d / 2} ${cx + w},${cy} ${cx},${cy + d / 2} ${cx - w},${cy}`} fill={top} />
    </g>
  );
}

/** Estrella de 5 puntas centrada en (cx, cy). */
function Star({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const ang = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`;
  });
  return <polygon points={pts.join(" ")} fill={fill} />;
}

/** Corona de 12 estrellas (guiño europeo para MiCA, sin usar el emblema oficial). */
function StarRing({ cx, cy, r, size, fill }: { cx: number; cy: number; r: number; size: number; fill: string }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        return <Star key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={size} fill={fill} />;
      })}
    </g>
  );
}

function Arrow({ id, x1, y1, x2, y2, color }: { id: string; x1: number; y1: number; x2: number; y2: number; color: string }) {
  return (
    <g>
      <defs>
        <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill={color} />
        </marker>
      </defs>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2.5" strokeDasharray="6 5" markerEnd={`url(#${id}-arrow)`} />
    </g>
  );
}

/** Ventana de código/terminal con barra de título. */
function Window({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#0a1428" stroke={P.white} strokeOpacity="0.14" />
      <rect x={x} y={y} width={w} height="22" rx="10" fill={P.white} fillOpacity="0.06" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 14 + i * 12} cy={y + 11} r="3.5" fill={[P.vermilion, P.amber, P.green][i]} fillOpacity="0.85" />
      ))}
      {children}
    </g>
  );
}

const covers: Record<CoverKey, (id: string) => React.ReactNode> = {
  // 01 · Breve historia del dinero → doble gasto → whitepaper → claves.
  "module:money-bitcoin": (id) => (
    <Frame id={id} accent={P.btc} accent2={P.amber} caption="DE LA CONCHA AL BITCOIN · 21.000.000"
      label="Evolución del dinero: concha, moneda de oro y billete hasta la moneda de Bitcoin, con su emisión limitada a 21 millones">
      {/* Concha */}
      <g transform="translate(58 112)">
        <ellipse rx="17" ry="23" fill="#f3e3c3" />
        <path d="M0 -18 V18" stroke="#b89a66" strokeWidth="2" />
        {[-12, -4, 4, 12].map((y) => <path key={y} d={`M-5 ${y} h10`} stroke="#b89a66" strokeWidth="1.5" />)}
      </g>
      {/* Moneda de oro */}
      <g transform="translate(118 112)">
        <circle r="21" fill="#e6b84c" stroke="#b8862c" strokeWidth="3" />
        <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7a5414" style={mono}>Au</text>
      </g>
      {/* Billete */}
      <g transform="translate(182 112)">
        <rect x="-27" y="-16" width="54" height="32" rx="4" fill="#9bd3a8" stroke="#4f9a62" strokeWidth="2" />
        <circle r="8" fill="none" stroke="#4f9a62" strokeWidth="2" />
      </g>
      <Arrow id={`${id}-1`} x1={216} y1={112} x2={262} y2={112} color={P.btc} />
      {/* Moneda de Bitcoin */}
      <circle cx="338" cy="112" r="72" fill={P.btc} fillOpacity="0.16" />
      <g transform="translate(338 112) rotate(14)">
        <circle r="54" fill={P.btc} />
        <circle r="46" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
        {/* "B" de Bitcoin con sus dos trazos verticales */}
        <path d="M-6 -36 V-26 M6 -36 V-26 M-6 26 V36 M6 26 V36" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M-18 -26 H6 C 20 -26, 22 -2, 6 -2 H-18 Z M-18 -2 H10 C 26 -2, 26 26, 8 26 H-18 Z M-12 -26 V26"
          fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
      </g>
      {/* Curva de emisión con halvings */}
      <path d="M40 225 L120 225 L120 212 L200 212 L200 205 L280 205 L280 201.5 L360 201.5 L360 199.7 L450 199.7"
        fill="none" stroke={P.btc} strokeWidth="2.5" strokeOpacity="0.8" />
      <line x1="40" y1="198" x2="450" y2="198" stroke={P.white} strokeOpacity="0.25" strokeDasharray="3 4" />
      <text x="450" y="192" textAnchor="end" fontSize="10" fill={P.btc} style={mono}>21M</text>
    </Frame>
  ),

  // 02 · Bloques, hashing y encadenamiento · consenso · nodos.
  "module:blockchain": (id) => (
    <Frame id={id} accent={P.cyan} accent2={P.violetDeep} caption="HASH(BLOQUE N-1) → BLOQUE N"
      label="Cuatro bloques en 3D encadenados por sus hashes, con el último recién añadido, sobre una red de nodos">
      <g stroke={P.cyan} strokeOpacity="0.18">
        {[[40, 60, 120, 40], [120, 40, 210, 52], [300, 45, 380, 60], [380, 60, 450, 40], [60, 200, 160, 215], [330, 215, 440, 200]].map(([a, b, c, d], i) => (
          <line key={i} x1={a} y1={b} x2={c} y2={d} />
        ))}
      </g>
      {[[40, 60], [120, 40], [210, 52], [300, 45], [380, 60], [450, 40], [60, 200], [160, 215], [330, 215], [440, 200]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={P.cyan} fillOpacity="0.5" />
      ))}
      {[78, 183, 288, 393].map((cx, i) => {
        const last = i === 3;
        return (
          <g key={cx}>
            <Cube cx={cx} cy={118} a={36}
              top={last ? "#ff8f73" : "#8ae6eb"} left={last ? P.vermilion : "#3fb8c0"} right={last ? "#c2401f" : "#2a8d94"} />
            <text x={cx} y={176} textAnchor="middle" fontSize="10" fill={last ? P.vermilion : P.cyan} style={mono}>
              {["#00a3f1", "#7be09c", "#c41d52", "nuevo"][i]}
            </text>
            {i < 3 && (
              <g stroke={P.white} strokeOpacity="0.6" strokeWidth="2.5" fill="none">
                <rect x={cx + 34} y={120} width="18" height="10" rx="5" />
                <rect x={cx + 46} y={120} width="18" height="10" rx="5" />
              </g>
            )}
          </g>
        );
      })}
    </Frame>
  ),

  // 03 · Cuentas y la EVM · gas · world computer · L2.
  "module:ethereum": (id) => (
    <Frame id={id} accent={P.violet} accent2={P.cyan} caption="UN ORDENADOR MUNDIAL · EVM · GAS"
      label="El diamante de Ethereum en el centro de una órbita de nodos, como un ordenador mundial, con un indicador de gas">
      <ellipse cx="240" cy="128" rx="175" ry="54" fill="none" stroke={P.violet} strokeOpacity="0.35" strokeDasharray="4 6" />
      <ellipse cx="240" cy="128" rx="120" ry="92" fill="none" stroke={P.cyan} strokeOpacity="0.18" />
      {[[65, 128], [415, 128], [150, 82], [330, 174], [240, 36], [240, 220]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? P.cyan : P.violet} />
      ))}
      {/* Diamante */}
      <polygon points="240,48 196,124 240,98" fill="#c9bbff" />
      <polygon points="240,48 284,124 240,98" fill="#a48bff" />
      <polygon points="196,124 240,98 240,150" fill="#8c72f2" />
      <polygon points="284,124 240,98 240,150" fill="#6f52e0" />
      <polygon points="196,134 240,160 240,210" fill="#c9bbff" />
      <polygon points="284,134 240,160 240,210" fill="#8c72f2" />
      {/* Gas */}
      <g transform="translate(380 200)">
        <rect x="-38" y="-14" width="76" height="28" rx="14" fill={P.white} fillOpacity="0.08" stroke={P.white} strokeOpacity="0.2" />
        <text y="5" textAnchor="middle" fontSize="11" fill={P.amber} style={mono}>GAS 12 gwei</text>
      </g>
    </Frame>
  ),

  // 04 · Qué es un smart contract · Solidity · ERC · patrones.
  "module:smart-contracts": (id) => (
    <Frame id={id} accent={P.cyan} accent2={P.vermilion} caption="SI SE CUMPLE LA CONDICIÓN → SE EJECUTA"
      label="Un contrato en código Solidity que, al cumplirse la condición, se convierte en un acuerdo firmado y ejecutado">
      <Window x={30} y={42} w={240} h={176}>
        {[
          [["contract ", P.violet], ["Escrow", P.cyan], [" {", P.white]],
          [["  function ", P.violet], ["release", P.cyan], ["() {", P.white]],
          [["    require", P.amber], ["(paid);", P.white]],
          [["    pay", P.cyan], ["(seller);", P.white]],
          [["  }", P.white]],
          [["}", P.white]],
        ].map((parts, i) => (
          <text key={i} x={46} y={86 + i * 21} fontSize="12" style={{ ...mono, whiteSpace: "pre" }}>
            {parts.map(([t, c], j) => <tspan key={j} fill={c} fillOpacity={c === P.white ? 0.75 : 1}>{t}</tspan>)}
          </text>
        ))}
      </Window>
      <Arrow id={`${id}-1`} x1={280} y1={130} x2={316} y2={130} color={P.cyan} />
      <g transform="translate(330 52)">
        <rect width="118" height="152" rx="8" fill="#f4f1ea" />
        {[22, 38, 54, 70, 86].map((y, i) => <rect key={y} x="16" y={y} width={i % 2 ? 70 : 86} height="5" rx="2.5" fill="#0d1b36" fillOpacity="0.2" />)}
        <circle cx="86" cy="122" r="20" fill={P.vermilion} />
        <path d="M76 122 l7 7 l13 -15" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  ),

  // 05 · AMMs y DEXs · lending · stablecoins · riesgo.
  "module:defi": (id) => (
    <Frame id={id} accent={P.violet} accent2={P.cyan} caption="POOL DE LIQUIDEZ · X · Y = K"
      label="Dos tokens intercambiándose a través de un pool de liquidez, junto a la curva x por y igual a k de un AMM">
      <g>
        <circle cx="92" cy="128" r="44" fill={P.cyan} fillOpacity="0.15" stroke={P.cyan} strokeWidth="3" />
        <text x="92" y="133" textAnchor="middle" fontSize="15" fontWeight="700" fill={P.cyan} style={mono}>ETH</text>
        <circle cx="248" cy="128" r="44" fill={P.violet} fillOpacity="0.15" stroke={P.violet} strokeWidth="3" />
        <text x="248" y="133" textAnchor="middle" fontSize="15" fontWeight="700" fill={P.violet} style={mono}>USDC</text>
        <path d="M134 108 C 160 84, 180 84, 206 108" fill="none" stroke={P.white} strokeOpacity="0.6" strokeWidth="2.5" />
        <path d="M206 148 C 180 172, 160 172, 134 148" fill="none" stroke={P.white} strokeOpacity="0.6" strokeWidth="2.5" />
        <polygon points="206,108 196,104 202,96" fill={P.white} fillOpacity="0.6" />
        <polygon points="134,148 144,152 138,160" fill={P.white} fillOpacity="0.6" />
      </g>
      {/* Curva AMM */}
      <g transform="translate(312 46)">
        <rect width="142" height="150" rx="10" fill={P.white} fillOpacity="0.05" stroke={P.white} strokeOpacity="0.12" />
        <path d="M18 12 V132 H132" stroke={P.white} strokeOpacity="0.35" fill="none" />
        <path d="M26 16 C 34 92, 70 118, 128 124" fill="none" stroke={P.vermilion} strokeWidth="3" />
        <circle cx="52" cy="92" r="5" fill={P.amber} />
        <text x="76" y="42" fontSize="12" fill={P.white} fillOpacity="0.8" style={mono}>x·y=k</text>
      </g>
    </Frame>
  ),

  // 06 · RWA · NFTs · representación on-chain · casos reales.
  "module:tokenization": (id) => (
    <Frame id={id} accent={P.vermilion} accent2={P.amber} caption="1 ACTIVO REAL → N PARTICIPACIONES ON-CHAIN"
      label="Un edificio real dividido en una cuadrícula de tokens, cada uno una participación on-chain del activo">
      {/* Edificio */}
      <g transform="translate(46 50)">
        <rect width="96" height="150" rx="4" fill="#f4f1ea" />
        <polygon points="0,0 48,-26 96,0" fill="#e2dccf" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={14 + (i % 3) * 26} y={16 + Math.floor(i / 3) * 30} width="16" height="18" rx="2" fill="#0d1b36" fillOpacity="0.25" />
        ))}
        <rect x="38" y="122" width="20" height="28" fill="#0d1b36" fillOpacity="0.35" />
      </g>
      <Arrow id={`${id}-1`} x1={160} y1={125} x2={214} y2={125} color={P.vermilion} />
      {/* Tokens */}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 248 + (i % 4) * 54;
        const y = 70 + Math.floor(i / 4) * 54;
        const owned = [0, 1, 5, 6, 10].includes(i);
        return (
          <g key={i}>
            <polygon
              points={`${x},${y - 20} ${x + 17},${y - 10} ${x + 17},${y + 10} ${x},${y + 20} ${x - 17},${y + 10} ${x - 17},${y - 10}`}
              fill={owned ? P.vermilion : P.white} fillOpacity={owned ? 0.9 : 0.06}
              stroke={owned ? P.vermilion : P.white} strokeOpacity={owned ? 1 : 0.3} strokeWidth="2" />
            {i === 0 && <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" style={mono}>1/12</text>}
          </g>
        );
      })}
    </Frame>
  ),

  // 07 · MiCA · AML/KYC · clasificación de tokens · compliance.
  "module:regulation": (id) => (
    <Frame id={id} accent={P.euBlue} accent2={P.gold} caption="MICA · AML/KYC · PROTECCIÓN DEL INVERSOR"
      label="Una balanza de la justicia dentro de una corona de doce estrellas europeas, junto a un documento de cumplimiento">
      <circle cx="200" cy="124" r="92" fill={P.euBlue} fillOpacity="0.28" />
      <StarRing cx={200} cy={124} r={78} size={9} fill={P.gold} />
      {/* Balanza */}
      <g stroke={P.white} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M200 74 V168 M176 168 H224" />
        <path d="M156 92 H244" />
        <path d="M156 92 L140 128 M156 92 L172 128 M244 92 L228 128 M244 92 L260 128" strokeWidth="1.5" />
      </g>
      <path d="M136 128 a20 9 0 0 0 40 0 z" fill={P.white} />
      <path d="M224 128 a20 9 0 0 0 40 0 z" fill={P.white} />
      <circle cx="200" cy="74" r="5" fill={P.gold} />
      {/* Documento */}
      <g transform="translate(330 60)">
        <rect width="112" height="140" rx="8" fill="#f4f1ea" />
        <text x="16" y="28" fontSize="13" fontWeight="700" fill={P.euBlue} style={mono}>MiCA</text>
        {[48, 72, 96, 120].map((y, i) => (
          <g key={y}>
            <rect x="16" y={y - 9} width="12" height="12" rx="2" fill={i < 3 ? "#2fa36b" : "none"} stroke="#2fa36b" strokeWidth="1.5" />
            {i < 3 && <path d={`M19 ${y - 3} l3 3 l5 -6`} stroke="#fff" strokeWidth="1.8" fill="none" />}
            <rect x="36" y={y - 6} width={i % 2 ? 46 : 60} height="5" rx="2.5" fill="#0d1b36" fillOpacity="0.2" />
          </g>
        ))}
      </g>
    </Frame>
  ),

  // 08 · Foundry · primer contrato · tests y despliegue · mini dApp.
  "module:building": (id) => (
    <Frame id={id} accent={P.green} accent2={P.vermilion} caption="FORGE TEST → DEPLOY → TU PRIMERA DAPP"
      label="Una terminal con los tests pasando y un cohete despegando hacia la blockchain: del código al despliegue">
      <Window x={30} y={48} w={220} h={160}>
        <text x="44" y="92" fontSize="12" fill={P.cyan} style={mono}>$ forge test</text>
        <text x="44" y="114" fontSize="12" fill={P.green} style={mono}>[PASS] test_mint()</text>
        <text x="44" y="134" fontSize="12" fill={P.green} style={mono}>[PASS] test_transfer()</text>
        <text x="44" y="154" fontSize="12" fill={P.green} style={mono}>[PASS] test_owner()</text>
        <text x="44" y="182" fontSize="12" fill={P.amber} style={mono}>$ forge script Deploy ▌</text>
      </Window>
      {/* Cohete */}
      <g transform="translate(360 118) rotate(35)">
        <path d="M0 -62 C 22 -40, 22 10, 16 30 H -16 C -22 10, -22 -40, 0 -62 Z" fill="#f4f1ea" />
        <circle cy="-20" r="10" fill={P.cyan} stroke="#0d1b36" strokeWidth="3" />
        <path d="M-16 10 L-32 38 L-14 30 Z M16 10 L32 38 L14 30 Z" fill={P.vermilion} />
        <path d="M-10 32 Q 0 74, 10 32 Z" fill={P.amber} />
        <path d="M-5 32 Q 0 56, 5 32 Z" fill="#fff" />
      </g>
      {[[300, 196], [282, 214], [318, 222], [262, 230]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={7 - i} fill={P.white} fillOpacity={0.18 - i * 0.03} />
      ))}
    </Frame>
  ),

  // Cryptography · hash → firma → Merkle → poscuántica.
  "module:cryptography": (id) => (
    <Frame id={id} accent={P.cyan} accent2={P.violetDeep} caption="HASH · FIRMA DIGITAL · ÁRBOL DE MERKLE"
      label="Un texto que entra en una función hash y sale como huella, junto a una llave y un candado y un árbol de Merkle">
      {/* Entrada → hash → huella */}
      <g transform="translate(30 62)">
        <rect width="92" height="34" rx="8" fill={P.white} fillOpacity="0.08" stroke={P.white} strokeOpacity="0.2" />
        <text x="46" y="22" textAnchor="middle" fontSize="13" fill={P.white} style={mono}>«SSBA»</text>
      </g>
      <Arrow id={`${id}-1`} x1={128} y1={79} x2={160} y2={79} color={P.cyan} />
      <g transform="translate(166 58)">
        <rect width="78" height="42" rx="10" fill={P.cyan} fillOpacity="0.18" stroke={P.cyan} strokeWidth="2" />
        <text x="39" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill={P.cyan} style={mono}>SHA-256</text>
      </g>
      <Arrow id={`${id}-2`} x1={250} y1={79} x2={282} y2={79} color={P.cyan} />
      <text x="290" y="84" fontSize="12" fill={P.cyan} style={mono}>3f9a…c41e</text>
      {/* Llave y candado */}
      <g transform="translate(70 170)">
        <circle r="18" fill="none" stroke={P.amber} strokeWidth="5" />
        <path d="M18 0 H74 M58 0 V14 M70 0 V10" stroke={P.amber} strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(190 160)">
        <path d="M-16 -4 V-18 A16 16 0 0 1 16 -18 V-4" fill="none" stroke={P.white} strokeOpacity="0.8" strokeWidth="4" />
        <rect x="-24" y="-6" width="48" height="40" rx="6" fill={P.white} fillOpacity="0.85" />
        <circle cy="12" r="5" fill={P.navy} />
      </g>
      {/* Árbol de Merkle */}
      <g stroke={P.violet} strokeWidth="2" strokeOpacity="0.7">
        <line x1="380" y1="128" x2="340" y2="168" />
        <line x1="380" y1="128" x2="420" y2="168" />
        <line x1="340" y1="168" x2="320" y2="206" />
        <line x1="340" y1="168" x2="360" y2="206" />
        <line x1="420" y1="168" x2="400" y2="206" />
        <line x1="420" y1="168" x2="440" y2="206" />
      </g>
      {(
        [
          [380, 128, P.violet],
          [340, 168, P.violet],
          [420, 168, P.violet],
          [320, 206, P.cyan],
          [360, 206, P.cyan],
          [400, 206, P.amber],
          [440, 206, P.cyan],
        ] as const
      ).map(([x, y, c], i) => (
        <rect key={i} x={x - 11} y={y - 9} width="22" height="18" rx="4" fill={P.navy} stroke={c} strokeWidth="2" />
      ))}
    </Frame>
  ),

  // Wallets & Custody · tipos de wallet → semilla → multisig → custodia.
  "module:custody": (id) => (
    <Frame id={id} accent={P.amber} accent2={P.cyan} caption="TUS CLAVES · TU SEMILLA · TU CUSTODIA"
      label="Una hardware wallet que pide confirmar una transacción, una tarjeta con las palabras de la frase semilla y la puerta de una cámara acorazada">
      {/* Hardware wallet */}
      <g transform="translate(46 60)">
        <rect width="120" height="150" rx="18" fill="#1b2a4a" stroke={P.white} strokeOpacity="0.25" strokeWidth="2" />
        <rect x="14" y="16" width="92" height="62" rx="6" fill="#0a1428" />
        <text x="60" y="40" textAnchor="middle" fontSize="10" fill={P.white} fillOpacity="0.8" style={mono}>¿Enviar</text>
        <text x="60" y="56" textAnchor="middle" fontSize="10" fill={P.amber} style={mono}>0,5 BTC?</text>
        <circle cx="38" cy="112" r="14" fill={P.vermilion} fillOpacity="0.85" />
        <circle cx="82" cy="112" r="14" fill={P.green} fillOpacity="0.85" />
        <path d="M76 112 l5 5 l9 -10" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
      {/* Frase semilla */}
      <g transform="translate(192 70)">
        <rect width="128" height="132" rx="8" fill="#f4f1ea" />
        {["1 abeja", "2 rumbo", "3 tela", "4 nube", "5 ola", "6 faro"].map((w, i) => (
          <text key={w} x={14 + (i % 2) * 58} y={30 + Math.floor(i / 2) * 34} fontSize="11" fill={P.navy} style={mono}>
            {w}
          </text>
        ))}
      </g>
      {/* Cámara acorazada */}
      <g transform="translate(396 134)">
        <rect x="-52" y="-62" width="104" height="124" rx="10" fill={P.amber} fillOpacity="0.14" stroke={P.amber} strokeWidth="3" />
        <circle r="30" fill="none" stroke={P.amber} strokeWidth="4" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="0" y1="0" x2={26 * Math.cos((a * Math.PI) / 180)} y2={26 * Math.sin((a * Math.PI) / 180)} stroke={P.amber} strokeWidth="3" />
        ))}
        <circle r="7" fill={P.amber} />
      </g>
    </Frame>
  ),

  // Scaling & Interoperability · rollups → blobs → puentes → mensajería.
  "module:scaling": (id) => (
    <Frame id={id} accent={P.violet} accent2={P.cyan} caption="ROLLUPS · BLOBS · PUENTES"
      label="Varias capas 2 apiladas sobre la capa base de Ethereum y un puente que conecta con otra cadena">
      {/* L1 y L2 */}
      <Slab cx={150} cy={190} w={110} d={50} t={18} top="#5a49b8" side="#3f3290" front="#34297a" />
      <text x="150" y="196" textAnchor="middle" fontSize="11" fill={P.white} style={mono}>L1</text>
      {(
        [
          [100, 140, "#8ae6eb", "#3fb8c0", "#2a8d94"],
          [200, 140, "#c9bbff", "#a48bff", "#7c5cff"],
          [150, 96, "#ffcf7a", "#ffb020", "#c98a12"],
        ] as const
      ).map(([cx, cy, top, side, front], i) => (
        <g key={i}>
          <Slab cx={cx} cy={cy} w={46} d={24} t={12} top={top} side={side} front={front} />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize="9" fill={P.navy} style={mono}>L2</text>
        </g>
      ))}
      {/* Blobs */}
      {[86, 118, 150, 182, 214].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 226 : 221} r="4.5" fill={P.cyan} fillOpacity={0.4 + i * 0.1} />
      ))}
      {/* Puente hacia otra cadena */}
      <path d="M270 150 Q 335 70, 400 150" fill="none" stroke={P.white} strokeOpacity="0.7" strokeWidth="4" />
      {[290, 312, 335, 358, 380].map((x) => {
        // Altura del arco en x (curva cuadrática con vértice en 335).
        const t = (x - 270) / 130;
        const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 70 + t * t * 150;
        return <line key={x} x1={x} y1={y} x2={x} y2="150" stroke={P.white} strokeOpacity="0.35" strokeWidth="2" />;
      })}
      <line x1="262" y1="150" x2="410" y2="150" stroke={P.white} strokeOpacity="0.5" strokeWidth="3" />
      <Cube cx={438} cy={150} a={26} top="#8ae6eb" left="#3fb8c0" right="#2a8d94" />
    </Frame>
  ),

  // Beyond Ethereum · Solana → appchains → Bitcoin → permisionadas → evaluación.
  "module:ecosystems": (id) => (
    <Frame id={id} accent={P.green} accent2={P.violetDeep} caption="SOLANA · COSMOS · POLKADOT · BITCOIN · PERMISIONADAS"
      label="Varias constelaciones de nodos de colores distintos, cada una un ecosistema, conectadas entre sí">
      <g stroke={P.white} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 5">
        <line x1="110" y1="92" x2="250" y2="70" />
        <line x1="250" y1="70" x2="380" y2="104" />
        <line x1="170" y1="186" x2="250" y2="70" />
        <line x1="330" y1="190" x2="170" y2="186" />
        <line x1="330" y1="190" x2="380" y2="104" />
      </g>
      {(
        [
          [110, 92, P.green, 6],
          [250, 70, P.violet, 5],
          [380, 104, P.btc, 4],
          [170, 186, P.cyan, 5],
          [330, 190, P.euBlue, 4],
        ] as const
      ).map(([cx, cy, c, n], k) => (
        <g key={k}>
          {Array.from({ length: n }, (_, i) => {
            const a = (i / n) * Math.PI * 2;
            const x = cx + 34 * Math.cos(a);
            const y = cy + 26 * Math.sin(a);
            return (
              <g key={i}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke={c} strokeOpacity="0.45" strokeWidth="1.5" />
                <circle cx={x} cy={y} r="4.5" fill={c} fillOpacity="0.85" />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="11" fill={P.navy} stroke={c} strokeWidth="3" />
        </g>
      ))}
    </Frame>
  ),

  // Itinerario Developer · Solidity → Foundry → DeFi → Security.
  "track:developer": (id) => (
    <Frame id={id} accent={P.cyan} accent2={P.green} caption="SOLIDITY → FOUNDRY → DEFI → SECURITY"
      label="Una pila de capas de desarrollo, de la dApp a los contratos y la red, protegida por un escudo de seguridad">
      {/* Pila de capas: red abajo, contratos en medio, dApp arriba */}
      {(
        [
          ["Nodo / red", "#2b4f78", "#1e3a5c", "#16304d", 190],
          ["Contratos", "#3fb8c0", "#2a8d94", "#20727a", 140],
          ["dApp", "#8ae6eb", "#57d9e0", "#3fb8c0", 90],
        ] as const
      ).map(([label, top, side, front, cy]) => (
        <g key={label}>
          <Slab cx={180} cy={cy} w={96} d={48} t={16} top={top} side={side} front={front} />
          <line x1={270} y1={cy} x2={292} y2={cy} stroke={P.white} strokeOpacity="0.3" />
          <text x={298} y={cy + 4} fontSize="12" fill={P.white} fillOpacity="0.85" style={mono}>{label}</text>
        </g>
      ))}
      <text x="34" y="66" fontSize="30" fontWeight="700" fill={P.cyan} fillOpacity="0.85" style={mono}>{"</>"}</text>
      {/* Escudo de seguridad */}
      <g transform="translate(424 118) scale(0.85)">
        <path d="M0 -50 L40 -34 V0 C40 28 22 44 0 54 C-22 44 -40 28 -40 0 V-34 Z" fill={P.green} fillOpacity="0.16" stroke={P.green} strokeWidth="3" />
        <path d="M-14 0 l10 10 l20 -22" fill="none" stroke={P.green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  ),

  // Itinerario DeFi · AMMs → lending → stablecoins → riesgo.
  "track:defi": (id) => (
    <Frame id={id} accent={P.violetDeep} accent2={P.vermilion} caption="AMMS · LENDING · STABLECOINS · RIESGO"
      label="Un gráfico de mercado con velas junto a una cámara acorazada de préstamos y un indicador de riesgo">
      {/* Velas */}
      <path d="M30 196 H262" stroke={P.white} strokeOpacity="0.2" />
      {[[44, 150, 172, 0], [66, 140, 160, 1], [88, 146, 166, 0], [110, 128, 150, 1], [132, 118, 140, 1], [154, 124, 136, 0], [176, 104, 126, 1], [198, 92, 116, 1], [220, 98, 110, 0], [242, 76, 100, 1]].map(
        ([x, y1, y2, up]) => (
          <g key={x}>
            <line x1={x} y1={y1 - 10} x2={x} y2={y2 + 10} stroke={up ? P.green : P.vermilion} strokeWidth="1.5" />
            <rect x={x - 6} y={y1} width="12" height={y2 - y1} rx="1.5" fill={up ? P.green : P.vermilion} />
          </g>
        ),
      )}
      {/* Cámara acorazada */}
      <g transform="translate(366 104)">
        <rect x="-62" y="-58" width="124" height="116" rx="12" fill={P.violetDeep} fillOpacity="0.2" stroke={P.violet} strokeWidth="3" />
        <circle r="34" fill="none" stroke={P.violet} strokeWidth="4" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1="0" y1="0" x2={30 * Math.cos((a * Math.PI) / 180)} y2={30 * Math.sin((a * Math.PI) / 180)} stroke={P.violet} strokeWidth="3" />
        ))}
        <circle r="8" fill={P.violet} />
      </g>
      {/* Indicador de riesgo */}
      <g transform="translate(366 222)">
        <path d="M-40 0 A40 40 0 0 1 40 0" fill="none" stroke={P.white} strokeOpacity="0.15" strokeWidth="8" />
        <path d="M-40 0 A40 40 0 0 1 12 -38" fill="none" stroke={P.amber} strokeWidth="8" />
        <line x1="0" y1="0" x2="14" y2="-28" stroke={P.white} strokeWidth="3" strokeLinecap="round" />
      </g>
    </Frame>
  ),

  // Itinerario Token Engineering · mecanismos → tokenomics → simulación → gobernanza.
  "track:token-engineering": (id) => (
    <Frame id={id} accent={P.vermilion} accent2={P.violetDeep} caption="INCENTIVOS · TOKENOMICS · SIMULACIÓN · GOBERNANZA"
      label="Un ciclo de incentivos entre usuarios, protocolo y gobernanza recorrido por agentes, sobre curvas de simulación">
      {/* Simulaciones de fondo */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i}
          d={`M20 ${200 - i * 6} C 120 ${150 + i * 14}, 200 ${215 - i * 10}, 300 ${160 + i * 8} S 430 ${120 + i * 16}, 470 ${110 + i * 12}`}
          fill="none" stroke={[P.cyan, P.violet, P.amber, P.vermilion][i]} strokeOpacity="0.25" strokeWidth="2" />
      ))}
      {/* Ciclo de incentivos */}
      <g fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M206 70 A80 80 0 0 1 318 150" stroke={P.vermilion} />
        <path d="M300 182 A80 80 0 0 1 180 182" stroke={P.violet} />
        <path d="M162 150 A80 80 0 0 1 206 70" stroke={P.cyan} />
      </g>
      {(
        [
          ["Usuarios", 240, 52, P.vermilion, 240, 22, "middle"],
          ["Protocolo", 330, 168, P.violet, 362, 172, "start"],
          ["Gobernanza", 150, 168, P.cyan, 118, 172, "end"],
        ] as const
      ).map(([label, x, y, c, lx, ly, anchor]) => (
        <g key={label}>
          <circle cx={x} cy={y} r="22" fill={P.navy} stroke={c} strokeWidth="3" />
          <circle cx={x} cy={y} r="7" fill={c} />
          <text x={lx} y={ly} textAnchor={anchor} fontSize="11" fill={P.white} fillOpacity="0.85" style={mono}>{label}</text>
        </g>
      ))}
      {/* Agentes en el ciclo */}
      {[[282, 86], [311, 120], [258, 196], [214, 198], [164, 118], [186, 84]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={P.white} fillOpacity="0.85" />
      ))}
      <text x="240" y="134" textAnchor="middle" fontSize="20" fontWeight="700" fill={P.amber} style={mono}>$</text>
    </Frame>
  ),

  // Itinerario Business · blockchain → modelos de negocio → tokenización → estrategia.
  "track:business": (id) => (
    <Frame id={id} accent={P.amber} accent2={P.vermilion} caption="MODELOS DE NEGOCIO · ESTRATEGIA · GO-TO-MARKET"
      label="Un lienzo de modelo de negocio con una gráfica de crecimiento ascendente y una flecha de estrategia">
      {/* Lienzo de modelo de negocio */}
      <g transform="translate(34 50)">
        {[[0, 0, 60, 150], [64, 0, 60, 72], [64, 78, 60, 72], [128, 0, 60, 150], [192, 0, 60, 72], [192, 78, 60, 72], [256, 0, 60, 150]].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill={P.white} fillOpacity={i === 3 ? 0.14 : 0.05} stroke={P.white} strokeOpacity="0.15" />
        ))}
        {[[30, 30], [94, 36], [94, 114], [158, 75], [222, 36], [222, 114], [286, 75]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill={[P.cyan, P.violet, P.amber, P.vermilion, P.cyan, P.green, P.violet][i]} />
        ))}
      </g>
      {/* Crecimiento */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={368 + i * 22} y={186 - (i + 1) * 30} width="16" height={(i + 1) * 30} rx="3" fill={P.amber} fillOpacity={0.35 + i * 0.18} />
      ))}
      <path d="M362 170 L392 140 L414 150 L456 96" fill="none" stroke={P.vermilion} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="456,96 444,98 452,108" fill={P.vermilion} />
    </Frame>
  ),

  // Itinerario Legal · MiCA → AML → clasificación de tokens → compliance.
  "track:legal": (id) => (
    <Frame id={id} accent={P.euBlue} accent2={P.amber} caption="MICA · AML · CLASIFICACIÓN DE TOKENS · COMPLIANCE"
      label="Un mazo de juez sobre un expediente con el símbolo de párrafo, junto a estrellas europeas y etiquetas de clasificación de tokens">
      <StarRing cx={392} cy={84} r={46} size={6} fill={P.gold} />
      {/* Expediente */}
      <g transform="translate(60 58)">
        <rect x="10" y="10" width="140" height="160" rx="8" fill="#d9d3c6" />
        <rect width="140" height="160" rx="8" fill="#f4f1ea" />
        <text x="70" y="78" textAnchor="middle" fontSize="54" fontWeight="700" fill={P.euBlue}>§</text>
        {[110, 126, 142].map((y, i) => <rect key={y} x="24" y={y} width={i === 2 ? 60 : 92} height="5" rx="2.5" fill="#0d1b36" fillOpacity="0.2" />)}
      </g>
      {/* Mazo */}
      <g transform="translate(250 150) rotate(-30)">
        <rect x="-8" y="-6" width="96" height="12" rx="6" fill="#b07a4a" />
        <rect x="-30" y="-24" width="40" height="48" rx="8" fill="#8a5a33" />
        <rect x="-34" y="-28" width="8" height="56" rx="3" fill="#c79a6b" />
        <rect x="6" y="-28" width="8" height="56" rx="3" fill="#c79a6b" />
      </g>
      {/* Clasificación de tokens */}
      {[["EMT", P.cyan, 196], ["ART", P.violet, 220], ["Utility", P.amber, 244]].map(([t, c, y]) => (
        <g key={t as string} transform={`translate(338 ${(y as number) - 40})`}>
          <rect width="96" height="18" rx="9" fill={c as string} fillOpacity="0.18" stroke={c as string} />
          <text x="48" y="13" textAnchor="middle" fontSize="10" fill={c as string} style={mono}>{t as string}</text>
        </g>
      ))}
    </Frame>
  ),

  // Itinerario Bitcoin · Script → Taproot → nodo → Lightning → custodia.
  "track:bitcoin": (id) => (
    <Frame id={id} accent={P.btc} accent2={P.amber} caption="SCRIPT · TAPROOT · NODO · LIGHTNING"
      label="Un nodo de Bitcoin con su pila de script junto a una moneda de Bitcoin y un rayo que representa la red Lightning">
      {/* Pila de Script */}
      <g transform="translate(40 52)">
        {["OP_DUP", "OP_HASH160", "<hash>", "OP_EQUALVERIFY", "OP_CHECKSIG"].map((op, i) => (
          <g key={op}>
            <rect y={i * 30} width="150" height="24" rx="6" fill={P.white} fillOpacity={0.06 + i * 0.02} stroke={P.btc} strokeOpacity="0.5" />
            <text x="12" y={i * 30 + 16} fontSize="11" fill={P.white} fillOpacity="0.85" style={mono}>{op}</text>
          </g>
        ))}
      </g>
      {/* Moneda */}
      <g transform="translate(290 118)">
        <circle r="48" fill={P.btc} />
        <circle r="40" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
        <text y="17" textAnchor="middle" fontSize="48" fontWeight="700" fill="#fff">₿</text>
      </g>
      {/* Rayo de Lightning */}
      <path d="M420 52 L388 128 H412 L396 196 L446 110 H420 L438 52 Z" fill={P.amber} stroke={P.navy} strokeWidth="2" strokeLinejoin="round" />
    </Frame>
  ),

  // Itinerario Security · metodología → vulnerabilidades → herramientas → DeFi → incidentes.
  "track:security": (id) => (
    <Frame id={id} accent={P.vermilion} accent2={P.cyan} caption="AMENAZAS · VULNERABILIDADES · AUDITORÍA"
      label="Una lupa que examina una ventana de código en la que se ha detectado un fallo, junto a un escudo">
      <Window x={30} y={44} w={250} h={170}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="48" y={82 + i * 20} width={[150, 110, 180, 90, 160, 120][i]} height="7" rx="3.5"
            fill={i === 3 ? P.vermilion : P.white} fillOpacity={i === 3 ? 0.9 : 0.2} />
        ))}
      </Window>
      {/* Lupa */}
      <g transform="translate(250 170)">
        <circle r="44" fill={P.white} fillOpacity="0.06" stroke={P.cyan} strokeWidth="6" />
        <line x1="32" y1="32" x2="72" y2="72" stroke={P.cyan} strokeWidth="10" strokeLinecap="round" />
      </g>
      {/* Escudo */}
      <g transform="translate(410 110)">
        <path d="M0 -56 L44 -38 V0 C44 30 24 48 0 58 C-24 48 -44 30 -44 0 V-38 Z" fill={P.vermilion} fillOpacity="0.16" stroke={P.vermilion} strokeWidth="3" />
        <path d="M-16 0 l11 11 l22 -24" fill="none" stroke={P.white} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  ),

  // Itinerario Institutional Finance · Basilea → dinero digital → euro digital → infraestructura → productos.
  "track:institutional": (id) => (
    <Frame id={id} accent={P.euBlue} accent2={P.gold} caption="BASILEA · EURO DIGITAL · TOKENIZACIÓN"
      label="Un edificio bancario clásico con columnas junto a una moneda de euro digital y bloques que representan activos tokenizados">
      {/* Banco */}
      <g transform="translate(46 60)">
        <polygon points="0,40 100,0 200,40" fill="#f4f1ea" />
        <rect y="40" width="200" height="10" fill="#d9d3c6" />
        {[16, 60, 104, 148].map((x) => (
          <rect key={x} x={x} y="58" width="22" height="96" rx="3" fill="#f4f1ea" />
        ))}
        <rect y="156" width="200" height="14" fill="#d9d3c6" />
      </g>
      {/* Euro digital */}
      <g transform="translate(318 104)">
        <circle r="44" fill={P.euBlue} fillOpacity="0.85" stroke={P.gold} strokeWidth="3" />
        <text y="16" textAnchor="middle" fontSize="44" fontWeight="700" fill={P.gold}>€</text>
      </g>
      <StarRing cx={318} cy={104} r={60} size={4.5} fill={P.gold} />
      {/* Activos tokenizados */}
      {[[396, 196], [430, 178], [430, 214]].map(([cx, cy], i) => (
        <Cube key={i} cx={cx} cy={cy} a={18} top="#8ae6eb" left="#3fb8c0" right="#2a8d94" />
      ))}
    </Frame>
  ),

  // Itinerario Zero-Knowledge · definición → matemáticas → SNARK/STARK → circuitos → aplicaciones.
  "track:zero-knowledge": (id) => (
    <Frame id={id} accent={P.violet} accent2={P.green} caption="DEMOSTRAR SIN REVELAR"
      label="Una caja cerrada con un secreto dentro de la que sale una prueba verificada, sobre la curva de un polinomio">
      {/* Polinomio de fondo */}
      <path d="M20 200 C 90 60, 150 230, 220 140 S 360 40, 460 150" fill="none" stroke={P.violet} strokeOpacity="0.35" strokeWidth="3" />
      {/* Caja con el secreto */}
      <g transform="translate(110 78)">
        <rect width="120" height="110" rx="14" fill="#1b2a4a" stroke={P.violet} strokeWidth="3" />
        <path d="M44 50 V38 A16 16 0 0 1 76 38 V50" fill="none" stroke={P.white} strokeOpacity="0.8" strokeWidth="4" />
        <rect x="36" y="48" width="48" height="38" rx="6" fill={P.white} fillOpacity="0.85" />
        <text x="60" y="73" textAnchor="middle" fontSize="13" fontWeight="700" fill={P.navy} style={mono}>x</text>
      </g>
      <Arrow id={`${id}-1`} x1={240} y1={133} x2={300} y2={133} color={P.green} />
      {/* Prueba verificada */}
      <g transform="translate(360 133)">
        <circle r="38" fill={P.green} fillOpacity="0.16" stroke={P.green} strokeWidth="3" />
        <path d="M-16 0 l11 12 l22 -26" fill="none" stroke={P.green} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <text y="60" textAnchor="middle" fontSize="11" fill={P.green} style={mono}>π ✓</text>
      </g>
    </Frame>
  ),

  // Curso Blockchain Fundamentals: el recorrido de los 12 módulos.
  "course:fundamentals": (id) => (
    <Frame id={id} accent={P.vermilion} accent2={P.cyan} caption="12 MÓDULOS · DE CERO A CONSTRUIR"
      label="Un camino con los doce módulos de Blockchain Fundamentals, desde el dinero y Bitcoin hasta construir tu primera dApp">
      <path d="M40 200 C 110 200, 90 120, 160 120 S 230 190, 290 170 S 340 70, 440 66"
        fill="none" stroke={P.white} strokeOpacity="0.25" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      {[[40, 200], [76, 190], [106, 162], [138, 126], [172, 124], [204, 148], [236, 170], [270, 174], [304, 156], [334, 116], [384, 80], [440, 66]].map(([x, y], i) => {
        const c = [P.btc, P.cyan, P.cyan, P.amber, P.violet, P.cyan, P.violet, P.green, P.violet, P.vermilion, P.gold, P.green][i];
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="14" fill={P.navy} stroke={c} strokeWidth="2.5" />
            <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={c} style={mono}>
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
      <path d="M440 49 V 18 L462 26 L440 34" fill={P.vermilion} stroke={P.vermilion} strokeWidth="2" strokeLinejoin="round" />
    </Frame>
  ),
};

export function hasCover(key: string): key is CoverKey {
  return key in covers;
}

/**
 * Portada 16:9 de un curso. `kind` + `slug` identifican el curso, p. ej.
 * kind="module" slug="defi". Si no hay portada, no pinta nada.
 */
export function CourseCover({
  kind,
  slug,
  className,
  rounded = "rounded-2xl",
}: {
  kind: "module" | "track" | "course";
  slug: string;
  className?: string;
  rounded?: string;
}) {
  const key = `${kind}:${slug}`;
  if (!hasCover(key)) return null;
  return (
    <div className={className}>
      <div className={`aspect-[16/9] w-full overflow-hidden ${rounded}`}>
        {covers[key](`cv-${kind}-${slug}`)}
      </div>
    </div>
  );
}
