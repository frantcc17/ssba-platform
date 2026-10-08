import {
  eventKindLabel,
  recurringEvents,
  ssbaEvents,
  type SsbaEventKind,
} from "./events";

/** Un evento con fecha concreta, venga de `ssbaEvents` o de una delegación. */
export type CalendarEvent = {
  slug: string;
  title: string;
  kind: SsbaEventKind | "delegacion";
  description: string;
  location: string;
  url?: string;
  chapter?: string;
  start: Date;
  /** Exclusivo: en eventos de día completo es el día siguiente al último. */
  end: Date;
  allDay: boolean;
};

const TZ = "Europe/Madrid";
const DAY = 24 * 60 * 60 * 1000;

/** "2027-07-06" → medianoche UTC de ese día. */
const utcDay = (date: string) => new Date(`${date}T00:00:00Z`);

export function allCalendarEvents(): CalendarEvent[] {
  const own: CalendarEvent[] = ssbaEvents.map((e) => ({
    slug: e.slug,
    title: e.title,
    kind: e.kind,
    description: e.description,
    location: e.location,
    url: e.url,
    chapter: e.chapter,
    start: new Date(e.start),
    end: new Date(e.end),
    allDay: false,
  }));

  const delegations: CalendarEvent[] = recurringEvents.flatMap((e) =>
    e.nextEdition
      ? [
          {
            slug: e.slug,
            title: e.name,
            kind: "delegacion" as const,
            description: `${e.about}\n\nSSBA aquí: ${e.ssba}`,
            location: `${e.city}, ${e.country}`,
            url: e.url,
            start: utcDay(e.nextEdition.start),
            end: new Date(utcDay(e.nextEdition.end).getTime() + DAY),
            allDay: true,
          },
        ]
      : [],
  );

  return [...own, ...delegations].sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** Eventos que aún no han terminado, del más cercano al más lejano. */
export function upcomingEvents(now = new Date()): CalendarEvent[] {
  return allCalendarEvents().filter((e) => e.end > now);
}

export function getCalendarEvent(slug: string): CalendarEvent | undefined {
  return allCalendarEvents().find((e) => e.slug === slug);
}

// ── Formato para mostrar ────────────────────────────────────────────────

const fmt = (opts: Intl.DateTimeFormatOptions, allDay: boolean) =>
  new Intl.DateTimeFormat("es-ES", { ...opts, timeZone: allDay ? "UTC" : TZ });

/** Bloque de fecha para la tarjeta: { day: "27", month: "oct" }. */
export function dateBadge(e: CalendarEvent) {
  return {
    day: fmt({ day: "numeric" }, e.allDay).format(e.start),
    month: fmt({ month: "short" }, e.allDay).format(e.start).replace(".", ""),
  };
}

/** "mar, 27 oct – jue, 29 oct 2026" o "jue, 12 nov 2026 · 19:00–21:00". */
export function formatEventWhen(e: CalendarEvent): string {
  const dayFmt = fmt({ weekday: "short", day: "numeric", month: "short", year: "numeric" }, e.allDay);
  if (e.allDay) {
    const last = new Date(e.end.getTime() - DAY);
    if (last.getTime() === e.start.getTime()) return dayFmt.format(e.start);
    const shortFmt = fmt({ weekday: "short", day: "numeric", month: "short" }, true);
    return `${shortFmt.format(e.start)} – ${dayFmt.format(last)}`;
  }
  const time = fmt({ hour: "2-digit", minute: "2-digit" }, false);
  return `${dayFmt.format(e.start)} · ${time.format(e.start)}–${time.format(e.end)}`;
}

/** "hoy", "mañana", "en 5 días" o "en curso" (para recordatorios en el panel). */
export function relativeWhen(e: CalendarEvent, now = new Date()): string {
  if (e.start <= now) return "en curso";
  const days = Math.round((startOfDay(e.start, e.allDay) - startOfDay(now, false)) / DAY);
  if (days <= 0) return "hoy";
  if (days === 1) return "mañana";
  return `en ${days} días`;
}

/** Medianoche (en ms) del día de `d`, contado en Madrid (o en UTC si es de día completo). */
function startOfDay(d: Date, allDay: boolean): number {
  // en-CA formatea como "YYYY-MM-DD".
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: allDay ? "UTC" : TZ }).format(d);
  return utcDay(ymd).getTime();
}

export const kindLabel = (e: CalendarEvent) => eventKindLabel[e.kind];

// ── Añadir al calendario ────────────────────────────────────────────────

/** 20271106 (día completo) o 20261112T180000Z (UTC). */
function stamp(d: Date, allDay: boolean): string {
  const iso = d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return allDay ? iso.slice(0, 8) : iso;
}

export function googleCalendarUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${stamp(e.start, e.allDay)}/${stamp(e.end, e.allDay)}`,
    details: e.url ? `${e.description}\n\n${e.url}` : e.description,
    location: e.location,
    ctz: TZ,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Escapa texto para iCalendar (RFC 5545 §3.3.11). */
function icsText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Corta las líneas a 75 octetos, continuando con un espacio (RFC 5545 §3.1). */
function fold(line: string): string {
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = new TextEncoder().encode(ch).length;
    if (bytes + size > 75) {
      out.push(current);
      current = " ";
      bytes = 1;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n");
}

function vevent(e: CalendarEvent, now: Date, domain: string): string[] {
  const date = (prop: string, d: Date) =>
    e.allDay ? `${prop};VALUE=DATE:${stamp(d, true)}` : `${prop}:${stamp(d, false)}`;

  // Recordatorios: un día antes siempre; una hora antes si tiene hora concreta.
  const alarms = (e.allDay ? ["-P1D"] : ["-P1D", "-PT1H"]).flatMap((trigger) => [
    "BEGIN:VALARM",
    `TRIGGER:${trigger}`,
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(e.title)}`,
    "END:VALARM",
  ]);

  return [
    "BEGIN:VEVENT",
    `UID:${e.slug}@${domain}`,
    `DTSTAMP:${stamp(now, false)}`,
    date("DTSTART", e.start),
    date("DTEND", e.end),
    `SUMMARY:${icsText(e.title)}`,
    `DESCRIPTION:${icsText(e.description)}`,
    `LOCATION:${icsText(e.location)}`,
    ...(e.url ? [`URL:${e.url}`] : []),
    ...alarms,
    "END:VEVENT",
  ];
}

/** Archivo .ics con uno o varios eventos (sirve también como feed de suscripción). */
export function toICS(events: CalendarEvent[], opts: { domain: string; now?: Date; name?: string }): string {
  const now = opts.now ?? new Date();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SSBA//Eventos//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    ...(opts.name ? [`X-WR-CALNAME:${icsText(opts.name)}`, `X-WR-TIMEZONE:${TZ}`] : []),
    ...events.flatMap((e) => vevent(e, now, opts.domain)),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
