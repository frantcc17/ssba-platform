import Link from "next/link";
import type { OnboardingStep } from "@/lib/dashboard";

export function OnboardingChecklist({ steps }: { steps: OnboardingStep[] }) {
  const done = steps.filter((s) => s.done).length;
  const pct = Math.round((done / steps.length) * 100);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-navy">Primeros pasos</h2>
        <span className="font-mono text-xs text-slate-500">
          {done}/{steps.length}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded bg-slate-100">
        <div className="h-full bg-cyan-500" style={{ width: `${pct}%` }} />
      </div>

      <ul className="mt-5 space-y-2">
        {steps.map((s) => (
          <li key={s.title}>
            <Link
              href={s.href}
              // Rutas que redirigen fuera (WhatsApp): sin prefetch y en pestaña nueva.
              prefetch={s.external ? false : undefined}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                  s.done
                    ? "border-cyan-500 bg-cyan-500 text-white"
                    : "border-slate-300 text-slate-300"
                }`}
              >
                {s.done ? "✓" : ""}
              </span>
              <div className="flex-1">
                <p className={`text-sm font-medium ${s.done ? "text-slate-500 line-through" : "text-navy"}`}>
                  {s.title}
                </p>
                <p className="text-xs text-slate-500">{s.description}</p>
              </div>
              {s.points > 0 && (
                <span className="font-mono text-xs text-cyan-600">+{s.points}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
