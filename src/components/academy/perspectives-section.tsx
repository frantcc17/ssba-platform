import type { Perspective, PerspectiveLens } from "@/lib/academy";

const badge: Record<PerspectiveLens, string> = {
  Económica: "bg-emerald-50 text-emerald-700",
  Legal: "bg-amber/20 text-navy",
  Ingeniería: "bg-cyan-50 text-cyan-700",
  Cypherpunk: "bg-violet-50 text-violet-700",
  "Banca y finanzas": "bg-blue/10 text-blue",
};

/**
 * Un mismo tema visto desde 5 disciplinas distintas. Compartido por módulos e itinerarios.
 * Con `bare` omite el título (cuando va dentro de un desplegable que ya lo lleva).
 */
export function PerspectivesSection({
  perspectives,
  bare = false,
}: {
  perspectives: Perspective[];
  bare?: boolean;
}) {
  if (perspectives.length === 0) return null;
  return (
    <section className={bare ? "" : "mt-12"}>
      {!bare && (
        <h2 className="mb-1 font-display text-xl font-semibold text-navy">
          Cinco maneras de mirar esto
        </h2>
      )}
      <p className="mb-5 text-sm text-slate-500">
        El mismo tema cambia según de dónde vengas: economía, derecho, ingeniería,
        banca o la cultura cypherpunk que dio origen a todo esto.
      </p>
      <div className="space-y-4">
        {perspectives.map((p) => (
          <div key={p.lens} className="rounded-xl border border-slate-200 p-5">
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${badge[p.lens]}`}
            >
              {p.lens}
            </span>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
