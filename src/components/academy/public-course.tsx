import Link from "next/link";
import { Button } from "@/components/ui";
import type { BibliographyEntry, Level } from "@/lib/academy";
import { formatMinutes } from "@/lib/reading-time";

type Unit = { title: string; summary?: string; minutes?: number };

/**
 * Ficha pública de un curso (módulo o itinerario): lo que ve quien aún no es
 * miembro antes de darse de alta. El contenido completo vive en el panel.
 */
export function PublicCourse({
  kind,
  level,
  duration,
  description,
  audience,
  prerequisites,
  reviewed,
  units,
  outcomes,
  bibliography,
  certificate,
}: {
  kind: "module" | "track";
  level: Level;
  duration: string;
  description: string;
  audience: string;
  prerequisites: string;
  reviewed: string;
  units: Unit[];
  outcomes: string[];
  bibliography: BibliographyEntry[];
  certificate: string;
}) {
  const unitName = kind === "module" ? "lecciones" : "etapas";
  // Fuentes destacadas: las de lectura obligatoria o, si no hay, las primeras.
  const featured = (bibliography.some((b) => b.required)
    ? bibliography.filter((b) => b.required)
    : bibliography
  ).slice(0, 3);

  const facts = [
    { k: "Nivel", v: level },
    { k: "Duración", v: duration },
    { k: kind === "module" ? "Lecciones" : "Etapas", v: String(units.length) },
    { k: "Fuentes", v: String(bibliography.length) },
  ];

  return (
    <>
      <p className="max-w-3xl text-[17px] leading-relaxed text-slate-700">{description}</p>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.k} className="rounded-xl border border-slate-200 px-4 py-3">
            <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{f.k}</dt>
            <dd className="mt-1 font-display text-lg font-semibold text-navy">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Para quién</h2>
          <p className="mt-1 text-sm text-slate-700">{audience}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Antes de empezar</h2>
          <p className="mt-1 text-sm text-slate-700">{prerequisites}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-navy">Temario</h2>
          <ol className="space-y-2">
            {units.map((u, i) => (
              <li key={u.title} className="rounded-lg border border-slate-200 px-4 py-3">
                <div className="flex items-center gap-3 text-sm font-medium text-navy">
                  <span className="font-mono text-xs text-blue">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">{u.title}</span>
                  {u.minutes && (
                    <span className="shrink-0 font-mono text-[11px] font-normal text-slate-500">
                      {formatMinutes(u.minutes)}
                    </span>
                  )}
                </div>
                {u.summary && <p className="mt-1 pl-8 text-sm text-slate-600">{u.summary}</p>}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-navy">Al terminar sabrás</h2>
          <ul className="space-y-3">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-sm text-slate-600">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                {o}
              </li>
            ))}
          </ul>

          <h2 className="mb-3 mt-10 font-display text-lg font-semibold text-navy">Fuentes destacadas</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {featured.map((b) => (
              <li key={b.url}>
                <span className="font-medium text-navy">{b.title}</span> · {b.author} ({b.year})
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-xs text-slate-500">
            {bibliography.length} fuentes · revisado en {reviewed}
          </p>

          <div className="mt-8 rounded-xl border border-cyan-200 bg-cyan-50/60 p-4 text-sm text-slate-700">
            <span className="font-medium text-navy">Certificado:</span> {certificate}{" "}
            <Link href="/academy/certifications" className="text-blue hover:underline">
              Ver certificaciones →
            </Link>
          </div>
        </div>
      </div>

      {/* Puerta de acceso */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b6bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <h2 className="mt-4 font-display text-lg font-semibold text-navy">Contenido para miembros</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Las {units.length} {unitName} desarrolladas, las prácticas, los conceptos clave, la
          bibliografía completa{kind === "module" ? ", el examen" : ""} y los vídeos están en tu
          panel.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Button href="/signup" variant="accent">
            Hazte miembro
          </Button>
          <Button href="/login" variant="ghost">
            Iniciar sesión
          </Button>
        </div>
      </div>
    </>
  );
}
