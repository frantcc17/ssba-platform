import Link from "next/link";
import { paths } from "@/config/navigation";
import { TiltCard } from "./tilt-card";

type PathKey = (typeof paths)[number]["key"];

/** Iconos de cada pilar; las piezas con clase icon-* se animan al pasar el ratón (globals.css). */
function PillarIcon({ kind }: { kind: PathKey }) {
  const common = {
    width: 40, height: 40, viewBox: "0 0 40 40", fill: "none",
    stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
  };
  if (kind === "LEARN") {
    return (
      <svg {...common} aria-hidden>
        <path d="M4 15 20 8l16 7-16 7z" />
        <path d="M11 18.5V26c0 2 4 4 9 4s9-2 9-4v-7.5" />
        <g className="icon-tassel">
          <path d="M33 16v9" />
          <circle cx="33" cy="27" r="1.6" fill="currentColor" />
        </g>
      </svg>
    );
  }
  if (kind === "BUILD") {
    return (
      <svg {...common} aria-hidden>
        <g>
          <rect className="icon-block" x="5" y="22" width="12" height="12" rx="2" />
          <rect className="icon-block" x="23" y="22" width="12" height="12" rx="2" />
          <rect className="icon-block" x="14" y="7" width="12" height="12" rx="2" />
        </g>
        <path d="M17 28h6M20 19v3" strokeDasharray="2 2" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden>
      <path d="M6 32V20M13 32V14M20 32V22" strokeOpacity="0.5" />
      <g className="icon-lens">
        <circle cx="25" cy="16" r="7" />
        <path d="m30 21 6 6" />
      </g>
    </svg>
  );
}

export function Paths() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div data-reveal className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-vermilion">Tres caminos</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy">
          Aprende, construye e investiga
        </h2>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {paths.map((p, i) => (
          <div key={p.key} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <TiltCard className="h-full">
              <Link
                href={p.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
              >
                {/* Franja de color del pilar */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: p.color }} />
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: p.soft, color: p.key === "RESEARCH" ? "#0e8a96" : p.color }}
                >
                  <PillarIcon kind={p.key} />
                </span>
                <span
                  className="mt-6 w-fit rounded px-2 py-1 font-mono text-xs font-medium"
                  style={{ backgroundColor: p.color, color: p.ink }}
                >
                  {p.title.toUpperCase()}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.blurb}</p>
                <span className="mt-5 font-mono text-xs uppercase tracking-wider text-navy transition-transform duration-300 group-hover:translate-x-1">
                  Explorar →
                </span>
              </Link>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
