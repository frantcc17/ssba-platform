"use client";

import Link from "next/link";
import { useAcademyProgress } from "@/components/academy/academy-progress";

type Step = { slug: string; number: number; title: string };

/**
 * Ruta de Fundamentals: los módulos en orden, unidos por una línea, para que
 * se vea que es un camino y no un catálogo. Con sesión iniciada marca los
 * completados y resalta el siguiente.
 */
export function FundamentalsPath({ steps }: { steps: Step[] }) {
  const progress = useAcademyProgress();
  const done = new Set(progress?.modules ?? []);
  const nextSlug = progress ? steps.find((s) => !done.has(s.slug))?.slug : undefined;

  return (
    <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
          Ruta recomendada · en este orden
        </p>
        {progress && (
          <p className="font-mono text-[11px] text-cyan-700">
            {done.size}/{steps.length} completados
          </p>
        )}
      </div>
      <ol className="-mx-1 mt-4 flex snap-x gap-0 overflow-x-auto px-1 pb-2">
        {steps.map((s, i) => {
          const isDone = done.has(s.slug);
          const isNext = s.slug === nextSlug;
          return (
            <li key={s.slug} className="relative flex w-24 shrink-0 snap-start flex-col items-center">
              {i > 0 && (
                <span
                  className={`absolute right-1/2 top-5 h-0.5 w-full -translate-y-1/2 ${
                    isDone ? "bg-cyan-500" : "bg-slate-200"
                  }`}
                  aria-hidden
                />
              )}
              <Link
                href={`/academy/fundamentals/${s.slug}`}
                className="group relative flex flex-col items-center gap-2 text-center"
                aria-label={`Módulo ${s.number}: ${s.title}${isDone ? " (completado)" : ""}`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold transition group-hover:scale-110 ${
                    isDone
                      ? "border-cyan-500 bg-cyan-500 text-white"
                      : isNext
                        ? "border-blue bg-blue text-white ring-4 ring-blue/20"
                        : "border-slate-300 bg-white text-navy"
                  }`}
                >
                  {isDone ? "✓" : String(s.number).padStart(2, "0")}
                </span>
                <span className="line-clamp-2 px-1 text-[11px] leading-tight text-slate-600 group-hover:text-blue">
                  {s.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
