"use client";

import { useState } from "react";
import type { TimelineGroup } from "@/lib/events-timeline";

/**
 * Delegaciones como línea de tiempo por meses, con el filtro
 * «Solo con fecha confirmada». Las tarjetas llegan ya pintadas del servidor.
 */
export function EventsTimeline({
  groups,
  cards,
}: {
  groups: TimelineGroup[];
  cards: Record<string, React.ReactNode>;
}) {
  const [onlyConfirmed, setOnlyConfirmed] = useState(false);
  const visible = groups
    .map((g) => ({ ...g, events: g.events.filter((e) => !onlyConfirmed || e.confirmed) }))
    .filter((g) => g.events.length > 0);

  return (
    <>
      <label className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-navy">
        <input
          type="checkbox"
          checked={onlyConfirmed}
          onChange={(e) => setOnlyConfirmed(e.target.checked)}
          className="h-4 w-4 accent-blue"
        />
        Solo con fecha confirmada
      </label>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          Ninguna delegación tiene aún fecha confirmada. Quita el filtro para ver las fechas habituales.
        </p>
      ) : (
        <ol className="mt-6 space-y-8 border-l-2 border-slate-200 pl-5 sm:pl-7">
          {visible.map((g) => (
            <li key={g.key} className="relative">
              <span
                className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-blue ring-2 ring-blue/30 sm:-left-[35px]"
                aria-hidden
              />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-blue">
                {g.label}
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {g.events.map((e) => (
                  <div key={e.slug} className="flex">
                    {cards[e.slug]}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
