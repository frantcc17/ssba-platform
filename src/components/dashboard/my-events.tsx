import Link from "next/link";
import { formatEventWhen, relativeWhen, type CalendarEvent } from "@/lib/calendar";
import { AddToCalendar } from "./add-to-calendar";

/**
 * Recordatorio en el panel: los eventos a los que el miembro se ha apuntado
 * y aún no han pasado. Si no hay ninguno, sugiere el próximo evento.
 */
export function MyEvents({ mine, next }: { mine: CalendarEvent[]; next?: CalendarEvent }) {
  if (mine.length === 0 && !next) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-navy">
          {mine.length > 0 ? "Tus próximos eventos" : "Próximo evento"}
        </h2>
        <Link href="/dashboard/events" className="text-sm text-blue">
          Ver calendario →
        </Link>
      </div>

      <ul className="mt-4 space-y-3">
        {(mine.length > 0 ? mine : [next!]).map((e) => (
          <li key={e.slug} className="rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium text-navy">{e.title}</p>
              <span className="rounded-full bg-amber/20 px-2 py-0.5 font-mono text-xs text-navy">
                {relativeWhen(e)}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {formatEventWhen(e)} · {e.location}
            </p>
            <div className="mt-2">
              <AddToCalendar event={e} />
            </div>
          </li>
        ))}
      </ul>

      {mine.length === 0 && (
        <p className="mt-3 text-sm text-slate-500">
          Márcalo con «Me interesa» en el calendario para tenerlo aquí como recordatorio.
        </p>
      )}
    </section>
  );
}
