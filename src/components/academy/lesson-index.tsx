"use client";

import { useEffect, useState } from "react";
import { formatMinutes } from "@/lib/reading-time";
import { openUnit, useReadLessons } from "@/components/academy/read-lessons";

type IndexUnit = { title: string; minutes: number };

/**
 * Índice de lecciones/etapas: fijo en la columna lateral en escritorio y,
 * en móvil, un botón «Contenido» flotante que abre el índice como hoja inferior.
 * Muestra cuáles has marcado como leídas.
 */
export function LessonIndex({
  storageKey,
  anchorPrefix,
  units,
  label,
}: {
  storageKey: string;
  anchorPrefix: string;
  units: IndexUnit[];
  /** "Lecciones" o "Etapas". */
  label: string;
}) {
  const { done } = useReadLessons(storageKey);
  const [sheet, setSheet] = useState(false);
  const [visible, setVisible] = useState(false);
  const readCount = done.filter((i) => i < units.length).length;

  // El botón móvil solo aparece mientras el temario está en pantalla.
  useEffect(() => {
    const el = document.getElementById(`${anchorPrefix}-unidades`);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [anchorPrefix]);

  // Enlaces directos a una lección/etapa (#etapa-3): la abre al cargar.
  useEffect(() => {
    const m = location.hash.match(/-(\d+)$/);
    if (m && location.hash === `#${anchorPrefix}-${m[1]}`) openUnit(`${anchorPrefix}-${m[1]}`);
  }, [anchorPrefix]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheet]);

  function go(i: number) {
    setSheet(false);
    openUnit(`${anchorPrefix}-${i + 1}`);
  }

  const list = (
    <>
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
        <p className="font-mono text-[11px] text-cyan-700">
          {readCount}/{units.length} leídas
        </p>
      </div>
      <div className="mb-3 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-cyan-500 transition-all"
          style={{ width: `${(readCount / Math.max(1, units.length)) * 100}%` }}
        />
      </div>
      <ol className="space-y-0.5">
        {units.map((u, i) => {
          const isRead = done.includes(i);
          return (
            <li key={u.title}>
              <button
                type="button"
                onClick={() => go(i)}
                className="flex min-h-11 w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-slate-50"
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                    isRead ? "bg-cyan-500 text-white" : "bg-blue/10 text-blue"
                  }`}
                  aria-hidden
                >
                  {isRead ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block leading-snug ${isRead ? "text-slate-500" : "text-navy"}`}>
                    {u.title}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {formatMinutes(u.minutes)}
                    {isRead && " · leída"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );

  return (
    <>
      <nav aria-label={`Índice de ${label.toLowerCase()}`} className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4">
          {list}
        </div>
      </nav>

      {/* Móvil y tablet */}
      <button
        type="button"
        onClick={() => setSheet(true)}
        aria-expanded={sheet}
        className={`fixed right-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-medium text-white shadow-lg transition lg:hidden ${
          visible && !sheet ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-4 w-4" aria-hidden>
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
        Contenido
        <span className="font-mono text-[11px] text-white/70">
          {readCount}/{units.length}
        </span>
      </button>

      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={`Índice de ${label.toLowerCase()}`}>
          <button
            type="button"
            aria-label="Cerrar índice"
            onClick={() => setSheet(false)}
            className="absolute inset-0 bg-navy/40"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto rounded-t-2xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl animate-menu-in">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-slate-200" aria-hidden />
            {list}
          </div>
        </div>
      )}
    </>
  );
}
