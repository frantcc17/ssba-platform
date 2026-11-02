import Link from "next/link";

type Step = { label: string; detail?: string; href: string; done?: boolean };

/**
 * Estado vacío útil: explica por qué no hay nada y qué hacer a continuación.
 * `steps` lista acciones concretas (con su enlace); `cta`/`href` es la principal.
 */
export function EmptyState({
  title,
  body,
  cta,
  href,
  steps,
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
  steps?: Step[];
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-10">
      <h2 className="font-display text-lg text-navy">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{body}</p>

      {steps && steps.length > 0 && (
        <ol className="mx-auto mt-6 max-w-md space-y-2 text-left">
          {steps.map((s, i) => (
            <li key={s.label}>
              <Link
                href={s.href}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-blue"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
                    s.done ? "bg-cyan-500 text-white" : "bg-blue/10 text-blue"
                  }`}
                  aria-hidden
                >
                  {s.done ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-sm font-medium ${s.done ? "text-slate-500 line-through" : "text-navy"}`}>
                    {s.label}
                  </span>
                  {s.detail && <span className="block text-xs text-slate-500">{s.detail}</span>}
                </span>
                <span className="text-slate-400" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {cta && href && (
        <Link
          href={href}
          className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          {cta}
        </Link>
      )}
    </div>
  );
}
