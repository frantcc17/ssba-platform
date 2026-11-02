"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  MAP_W,
  MAP_H,
  CANARY_BOX,
  provinces,
  comunidades,
  type Province,
} from "@/lib/spain-geo";
import {
  universities,
  universitiesByProvince,
  totalUniversities,
  universitySlug,
} from "@/lib/universities";
import { UniversitySearch } from "@/components/marketing/university-search";

// Tintes suaves por comunidad autónoma (legibles sobre el navy).
const CCAA_TINTS = [
  "#15304c", "#1a3a54", "#16354f", "#1d3346", "#153a52",
  "#1e3552", "#17324a", "#1b3b56", "#163650",
];
const ccaaFill = (ccaa: string) =>
  CCAA_TINTS[comunidades.indexOf(ccaa) % CCAA_TINTS.length];

/**
 * `present`: siglas de las universidades con estudiantes SSBA (de `getPresence`,
 * calculado en el servidor con los miembros reales).
 */
export function ChaptersMap({ present }: { present: string[] }) {
  const [selected, setSelected] = useState<Province | null>(null);
  const [hover, setHover] = useState<Province | null>(null);

  const presentSet = useMemo(() => new Set(present), [present]);
  const hasMembers = (short: string) => presentSet.has(short);

  /** Provincias que ya tienen estudiantes SSBA. */
  const memberProvinces = useMemo(
    () => new Set(universities.filter((u) => presentSet.has(u.short)).map((u) => u.province)),
    [presentSet],
  );

  const list = selected ? universitiesByProvince(selected.name) : [];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="font-display text-2xl font-semibold text-navy">
        Universidades de España
      </h2>
      <p className="mt-2 max-w-2xl text-slate-600">
        Haz clic en una provincia para ver sus universidades públicas y privadas
        y si ya hay estudiantes de SSBA en ellas.{" "}
        <span className="font-medium text-navy">
          {presentSet.size} de {totalUniversities}
        </span>{" "}
        con presencia SSBA.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        {/* Mapa */}
        <div className="overflow-hidden rounded-2xl bg-navy p-3 sm:p-5">
          <svg
            viewBox={`0 0 ${MAP_W} ${MAP_H}`}
            className="h-auto w-full"
            role="img"
            aria-label="Mapa de provincias de España con las universidades de SSBA"
          >
            {/* Recuadro de Canarias */}
            <rect
              x={CANARY_BOX.x} y={CANARY_BOX.y}
              width={CANARY_BOX.w} height={CANARY_BOX.h}
              rx="10" fill="#0b1c33" stroke="#2f5378" strokeWidth="1" strokeDasharray="4 5"
            />
            <text
              x={CANARY_BOX.x + 10} y={CANARY_BOX.y + 20}
              className="fill-slate-400" fontSize="12" fontFamily="monospace"
            >
              Canarias
            </text>

            {/* Provincias */}
            {provinces.map((p) => {
              const hasMembers = memberProvinces.has(p.name);
              const isSel = selected?.code === p.code;
              const isHover = hover?.code === p.code;
              return (
                <path
                  key={p.code}
                  d={p.d}
                  onClick={() => setSelected(isSel ? null : p)}
                  onMouseEnter={() => setHover(p)}
                  onMouseLeave={() => setHover((h) => (h?.code === p.code ? null : h))}
                  className="cursor-pointer transition-[fill] duration-150 focus:outline-none"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setSelected(isSel ? null : p);
                  }}
                  fill={
                    isSel
                      ? "#57d9e0"
                      : hasMembers
                        ? "#2c6f7d"
                        : ccaaFill(p.ccaa)
                  }
                  fillOpacity={isHover && !isSel ? 0.85 : 1}
                  stroke={isSel ? "#bff3f6" : "#3d6b93"}
                  strokeWidth={isSel ? 2 : isHover ? 1.4 : 0.7}
                />
              );
            })}

            {/* Etiqueta al pasar el cursor */}
            {hover && (
              <g pointerEvents="none">
                {(() => {
                  const label = `${hover.name} · ${hover.ccaa}`;
                  const w = label.length * 6.6 + 16;
                  let x = hover.cx - w / 2;
                  let y = hover.cy - 30;
                  x = Math.min(Math.max(x, 6), MAP_W - w - 6);
                  if (y < 6) y = hover.cy + 14;
                  return (
                    <>
                      <rect x={x} y={y} width={w} height={22} rx="5" fill="#0b1626" stroke="#2f5378" />
                      <text x={x + 8} y={y + 15} fontSize="12" className="fill-white" fontFamily="ui-sans-serif, system-ui">
                        {label}
                      </text>
                    </>
                  );
                })()}
              </g>
            )}
          </svg>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-300">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-[#2c6f7d]" />
              Provincia con estudiantes SSBA
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm border border-slate-500 bg-[#15304c]" />
              Sin estudiantes todavía
            </span>
          </div>
        </div>

        {/* Panel de universidades */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg text-navy">{selected.name}</h3>
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                    {selected.ccaa}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="font-mono text-xs text-slate-500 hover:text-navy"
                >
                  ✕
                </button>
              </div>

              {list.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  Sin universidades registradas en esta provincia.
                </p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {list.map((uni) => (
                    <li key={uni.short}>
                      <Link
                        href={`/chapters/${universitySlug(uni)}`}
                        className="block rounded-lg border border-slate-200 p-3 transition hover:border-blue"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-navy">
                            {uni.name} →
                          </span>
                          <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] uppercase text-slate-500">
                            {uni.type === "publica" ? "Pública" : "Privada"}
                          </span>
                        </div>
                        <p
                          className={`mt-1 font-mono text-xs ${hasMembers(uni.short) ? "text-cyan-600" : "text-slate-500"}`}
                        >
                          {hasMembers(uni.short)
                            ? "● Con estudiantes SSBA"
                            : "○ Sin estudiantes todavía"}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <p className="text-sm font-medium text-navy">
                Selecciona una provincia
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Haz clic en el mapa para ver las universidades de esa provincia y
                su estado en SSBA.
              </p>
            </div>
          )}
        </div>
      </div>

      <UniversitySearch present={presentSet} />

      <Link
        href="/chapters/start"
        className="mt-6 inline-flex h-11 items-center rounded-lg border border-slate-300 px-5 text-sm font-medium text-navy transition hover:bg-slate-50"
      >
        Crear un chapter →
      </Link>
    </section>
  );
}
