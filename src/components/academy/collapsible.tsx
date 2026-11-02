import type { Subtopic } from "@/lib/academy";

/**
 * Bloque desplegable del material de un curso (lección, subtema, ramificación
 * o sección). Usa <details> nativo: funciona sin JS y es accesible por teclado.
 * `level` 0 = sección/lección, 1 = subtema, 2+ = ramificación.
 */
export function Collapsible({
  title,
  index,
  hint,
  level = 0,
  defaultOpen = false,
  id,
  children,
}: {
  title: string;
  /** Numeración que se muestra delante ("01", "2.1"...). */
  index?: string;
  /** Texto corto a la derecha del título (nº de subtemas, etc.). */
  hint?: string;
  level?: number;
  defaultOpen?: boolean;
  id?: string;
  children: React.ReactNode;
}) {
  const box =
    level === 0
      ? "rounded-2xl border border-slate-200 bg-white"
      : level === 1
        ? "rounded-xl border border-slate-200 bg-slate-50/60"
        : "rounded-lg border-l-2 border-cyan-500/40 bg-white";
  const head =
    level === 0
      ? "px-5 py-4 font-display text-lg font-semibold text-navy"
      : level === 1
        ? "px-4 py-3 font-display text-[15px] font-semibold text-navy"
        : "px-3 py-2 text-sm font-medium text-navy";

  return (
    <details id={id} open={defaultOpen} data-collapsible className={`group scroll-mt-24 ${box}`}>
      <summary
        className={`flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden ${head}`}
      >
        {index && (
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-blue/10 font-mono text-blue ${
              level === 0 ? "h-7 min-w-7 px-1 text-xs" : "h-6 min-w-6 px-1 text-[11px]"
            }`}
          >
            {index}
          </span>
        )}
        <span className="min-w-0 flex-1">{title}</span>
        {hint && (
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-slate-500 max-sm:max-w-24 max-sm:text-right max-sm:leading-tight">
            {hint}
          </span>
        )}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className={level === 0 ? "px-5 pb-5" : level === 1 ? "px-4 pb-4" : "px-3 pb-3"}>
        {children}
      </div>
    </details>
  );
}

/** Párrafos de una clase. */
export function Paragraphs({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <div
      className={`max-w-[68ch] space-y-4 leading-[1.75] text-slate-700 ${small ? "text-sm" : "text-[15px] sm:text-base"}`}
    >
      {items.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Subtemas de una lección, con sus ramificaciones anidadas (recursivo). */
export function SubtopicTree({
  items,
  prefix,
  level = 1,
}: {
  items: Subtopic[];
  prefix: string;
  level?: number;
}) {
  return (
    <div className="space-y-2">
      {items.map((s, i) => {
        const index = `${prefix}.${i + 1}`;
        return (
          <Collapsible
            key={s.title}
            title={s.title}
            index={index}
            level={level}
            hint={s.branches?.length ? `${s.branches.length} ramas` : undefined}
          >
            <Paragraphs items={s.content} small={level > 1} />
            {s.branches && s.branches.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Ramificaciones
                </p>
                <SubtopicTree items={s.branches} prefix={index} level={level + 1} />
              </div>
            )}
          </Collapsible>
        );
      })}
    </div>
  );
}
