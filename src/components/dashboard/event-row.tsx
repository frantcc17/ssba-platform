import Link from "next/link";
import {
  dateBadge,
  formatEventWhen,
  kindLabel,
  relativeWhen,
  type CalendarEvent,
} from "@/lib/calendar";
import { normalize } from "@/lib/universities";
import { AddToCalendar } from "./add-to-calendar";
import { EventRsvpButton } from "./event-rsvp-button";

/** Evento con fecha concreta: bloque de fecha, datos, calendario y "Me interesa". */
export function EventRow({
  event,
  rsvp,
}: {
  event: CalendarEvent;
  /** Si se pasa, muestra el botón de apuntarse. */
  rsvp?: { interested: boolean; count: number };
}) {
  const badge = dateBadge(event);
  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
        <span className="font-display text-xl font-bold leading-none">{badge.day}</span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
          {badge.month}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-cyan-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-700">
            {kindLabel(event)}
          </span>
          {event.chapter && (
            <Link
              href={`/chapters/${normalize(event.chapter)}`}
              className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-500 transition hover:border-blue"
            >
              Chapter {event.chapter}
            </Link>
          )}
          <span className="font-mono text-xs text-amber-700">{relativeWhen(event)}</span>
        </div>

        <h3 className="mt-2 font-display text-lg text-navy">{event.title}</h3>
        <p className="text-sm text-slate-500">
          {formatEventWhen(event)} · {event.location}
        </p>
        {event.kind !== "delegacion" && (
          <p className="mt-2 text-sm text-slate-600">{event.description}</p>
        )}

        <div className="mt-3 space-y-1">
          <AddToCalendar event={event} />
          {event.url && (
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-blue"
            >
              {event.kind === "delegacion" ? "Web del evento →" : "Más información →"}
            </a>
          )}
        </div>

        {rsvp && (
          <EventRsvpButton
            eventSlug={event.slug}
            initialInterested={rsvp.interested}
            initialCount={rsvp.count}
          />
        )}
      </div>
    </article>
  );
}
