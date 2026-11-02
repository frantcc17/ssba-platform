import Link from "next/link";
import type { ContinueTarget } from "@/lib/continue";

/** «Continúa donde lo dejaste»: el siguiente tema pendiente, a un toque. */
export function ContinueCard({ target }: { target: ContinueTarget | null }) {
  if (!target) {
    return (
      <section className="rounded-2xl border border-cyan-500/40 bg-cyan-50 p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-700">
          Fundamentals completado ✓
        </p>
        <h2 className="mt-1 font-display text-lg font-semibold text-navy">
          Elige tu siguiente itinerario
        </h2>
        <Link
          href="/dashboard/courses"
          className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:bg-blue/90"
        >
          Ver itinerarios →
        </Link>
      </section>
    );
  }

  const pct = Math.round((target.done / target.total) * 100);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
        {target.fresh ? "Empieza por aquí" : "Continúa donde lo dejaste"}
      </p>
      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-slate-500">{target.course}</p>
          <h2 className="font-display text-lg font-semibold text-navy">{target.title}</h2>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-2 w-40 overflow-hidden rounded bg-slate-100">
              <div className="h-full bg-cyan-500" style={{ width: `${pct}%` }} />
            </div>
            <span className="font-mono text-xs text-slate-500">
              {target.done}/{target.total}
            </span>
          </div>
        </div>
        <Link
          href={target.href}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-blue px-5 py-2 text-sm font-medium text-white transition hover:bg-blue/90"
        >
          {target.fresh ? "Empezar →" : "Continuar →"}
        </Link>
      </div>
    </section>
  );
}
