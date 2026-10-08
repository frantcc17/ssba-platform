import { googleCalendarUrl, type CalendarEvent } from "@/lib/calendar";

/** Enlaces para añadir un evento a Google Calendar o descargarlo como .ics (Apple, Outlook). */
export function AddToCalendar({ event }: { event: CalendarEvent }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
        + Calendario
      </span>
      <a
        href={googleCalendarUrl(event)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue transition hover:text-navy"
      >
        Google
      </a>
      <a
        href={`/api/events/${event.slug}/ics`}
        download
        className="text-blue transition hover:text-navy"
      >
        Apple / Outlook (.ics)
      </a>
    </div>
  );
}
