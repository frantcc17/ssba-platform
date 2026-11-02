"use client";

import { openUnit, useReadLessons } from "@/components/academy/read-lessons";

/** Pie de cada lección/etapa: marcarla como leída y pasar a la siguiente. */
export function LessonEnd({
  storageKey,
  anchorPrefix,
  index,
  nextTitle,
  unitName,
}: {
  storageKey: string;
  anchorPrefix: string;
  index: number;
  nextTitle?: string;
  /** "lección" o "etapa". */
  unitName: string;
}) {
  const { done, toggle } = useReadLessons(storageKey);
  const isRead = done.includes(index);

  function next() {
    toggle(index, true);
    const current = document.getElementById(`${anchorPrefix}-${index + 1}`);
    if (current instanceof HTMLDetailsElement) current.open = false;
    openUnit(`${anchorPrefix}-${index + 2}`);
  }

  return (
    <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={() => toggle(index)}
        aria-pressed={isRead}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
          isRead
            ? "border-cyan-500 bg-cyan-50 text-cyan-700"
            : "border-slate-300 text-slate-600 hover:bg-slate-50 hover:text-navy"
        }`}
      >
        <span aria-hidden>{isRead ? "✓" : "○"}</span>
        {isRead ? `${cap(unitName)} leída` : "Marcar como leída"}
      </button>
      {nextTitle ? (
        <button
          type="button"
          onClick={next}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue px-4 py-2 text-left text-sm font-medium text-white transition hover:bg-blue/90"
        >
          <span className="min-w-0">
            <span className="block text-[11px] font-normal uppercase tracking-wider text-white/75">
              Siguiente {unitName}
            </span>
            <span className="line-clamp-1">{nextTitle}</span>
          </span>
          <span aria-hidden>→</span>
        </button>
      ) : (
        <p className="text-sm text-slate-500">Has llegado al final del temario.</p>
      )}
    </div>
  );
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
