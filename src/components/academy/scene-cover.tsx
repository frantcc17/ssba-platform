import { Cube, Frame, P, mono } from "@/components/academy/course-cover";

/**
 * Cabeceras ilustradas de eventos y chapters, en el mismo estilo que las
 * portadas de los cursos (fondo navy, rejilla de puntos, halos y bloques
 * isométricos). Se generan a partir de los datos: no hay que dibujar una a una.
 */

const display = { fontFamily: "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif" };

/** Parejas de acentos de marca; cada evento/chapter toma una según su slug. */
const ACCENTS: [string, string][] = [
  [P.vermilion, P.violet],
  [P.cyan, P.violetDeep],
  [P.amber, P.vermilion],
  [P.violet, P.cyan],
  [P.green, P.cyan],
  [P.euBlue, P.amber],
];

function hash(text: string) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** Parte un texto en líneas de como mucho `max` caracteres, por palabras. */
function lines(text: string, max: number) {
  const out: string[] = [];
  for (const w of text.split(/\s+/)) {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length <= max) out[out.length - 1] = `${last} ${w}`;
    else out.push(w);
  }
  return out.slice(0, 3);
}

function shade(hex: string, alpha: number) {
  return `${hex}${Math.round(alpha * 255).toString(16).padStart(2, "0")}`;
}

/** Cabecera de una delegación: nombre, ciudad y una ruta desde Madrid hasta el evento. */
export function EventCover({
  slug,
  name,
  city,
  when,
  className,
}: {
  slug: string;
  name: string;
  city: string;
  when: string;
  className?: string;
}) {
  const h = hash(slug);
  const [a, b] = ACCENTS[h % ACCENTS.length];
  const tower = 2 + (h % 3);
  const id = `ev-${slug}`;
  const nameLines = lines(name, 18);

  return (
    <div className={`aspect-[16/9] w-full overflow-hidden ${className ?? ""}`}>
      <Frame id={id} label={`${name} · ${city}`} accent={a} accent2={b} caption={`DELEGACIÓN SSBA · ${when.toUpperCase()}`}>
        {/* Ruta: de Madrid (abajo) al evento (arriba a la derecha) */}
        <path d="M300 214 C 330 120, 380 110, 420 70" fill="none" stroke={a} strokeOpacity="0.7" strokeWidth="2" strokeDasharray="4 6" />
        <circle cx="300" cy="214" r="5" fill={P.white} fillOpacity="0.8" />
        <text x="312" y="232" fontSize="10" fill={P.white} fillOpacity="0.55" style={mono}>MADRID</text>
        <circle cx="420" cy="70" r="14" fill={shade(a, 0.25)} />
        <circle cx="420" cy="70" r="6" fill={a} />

        {/* Escenario de bloques */}
        {Array.from({ length: tower }, (_, i) => (
          <Cube key={i} cx={392} cy={196 - i * 26} a={26} top={shade(a, 0.95)} left={shade(b, 0.75)} right={shade(b, 0.45)} />
        ))}
        <Cube cx={436} cy={210} a={20} top={shade(b, 0.9)} left={shade(a, 0.55)} right={shade(a, 0.35)} />

        {/* Texto */}
        {nameLines.map((l, i) => (
          <text key={l} x="22" y={52 + i * 30} fontSize="26" fontWeight="700" fill={P.white} style={display}>
            {l}
          </text>
        ))}
        <text x="22" y={52 + nameLines.length * 30 + 12} fontSize="13" fill={a} letterSpacing="2" style={mono}>
          {city.toUpperCase()}
        </text>
      </Frame>
    </div>
  );
}

/** Ilustración genérica de chapter: el campus hecho de bloques y las siglas de la universidad. */
export function ChapterCover({
  short,
  name,
  province,
  className,
}: {
  short: string;
  name: string;
  province: string;
  className?: string;
}) {
  const h = hash(short);
  const [a, b] = ACCENTS[h % ACCENTS.length];
  const id = `ch-${short.replace(/[^A-Za-z0-9]/g, "")}`;
  const cols = [0, 1, 2, 3, 4];

  return (
    <div className={`aspect-[16/9] w-full overflow-hidden ${className ?? ""}`}>
      <Frame id={id} label={`Chapter SSBA de ${name}`} accent={a} accent2={b} caption={`CHAPTER SSBA · ${province.toUpperCase()}`}>
        {/* Campus: una fila de bloques con un edificio central más alto */}
        {cols.map((c) => {
          const height = c === 2 ? 3 : c === 1 || c === 3 ? 2 : 1;
          return Array.from({ length: height }, (_, i) => (
            <Cube
              key={`${c}-${i}`}
              cx={296 + c * 40}
              cy={196 - i * 22 + Math.abs(c - 2) * 6}
              a={22}
              top={c === 2 && i === height - 1 ? a : "#2b4569"}
              left={"#1d3352"}
              right={"#162a45"}
            />
          ));
        })}
        {/* Nodos de la red encima del campus */}
        <path d="M300 92 L372 64 L444 92" fill="none" stroke={a} strokeOpacity="0.6" strokeWidth="1.5" />
        {[300, 372, 444].map((x, i) => (
          <circle key={x} cx={x} cy={i === 1 ? 64 : 92} r={i === 1 ? 7 : 5} fill={i === 1 ? a : P.white} fillOpacity={i === 1 ? 1 : 0.75} />
        ))}

        <text x="22" y="112" fontSize={short.length > 6 ? 46 : 64} fontWeight="700" fill={P.white} style={display}>
          {short}
        </text>
        {lines(name, 26).slice(0, 2).map((l, i) => (
          <text key={l} x="24" y={146 + i * 18} fontSize="13" fill={P.white} fillOpacity="0.7" style={display}>
            {l}
          </text>
        ))}
      </Frame>
    </div>
  );
}
