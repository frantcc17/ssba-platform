import { describe, it, expect } from "vitest";
import {
  formatEventWhen,
  googleCalendarUrl,
  relativeWhen,
  toICS,
  upcomingEvents,
  type CalendarEvent,
} from "./calendar";

/** Evento con hora: 12 nov 2026, 19:00–21:00 en Madrid (UTC+1). */
const meetup: CalendarEvent = {
  slug: "meetup-test",
  title: "Meetup, pizza; networking",
  kind: "meetup",
  description: "Línea 1\nLínea 2",
  location: "Alcalá",
  start: new Date("2026-11-12T19:00:00+01:00"),
  end: new Date("2026-11-12T21:00:00+01:00"),
  allDay: false,
};

/** Evento de día completo: 6–7 jul 2027 (fin exclusivo el 8). */
const conference: CalendarEvent = {
  slug: "conf-test",
  title: "Signal Week",
  kind: "delegacion",
  description: "Conferencia",
  location: "París, Francia",
  start: new Date("2027-07-06T00:00:00Z"),
  end: new Date("2027-07-08T00:00:00Z"),
  allDay: true,
};

describe("upcomingEvents", () => {
  it("solo incluye eventos que aún no han terminado, ordenados por fecha", () => {
    const now = new Date("2026-10-08T12:00:00Z");
    const list = upcomingEvents(now);
    expect(list.every((e) => e.end > now)).toBe(true);
    const starts = list.map((e) => e.start.getTime());
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it("deja fuera un evento cuando pasa su fecha de fin", () => {
    const before = upcomingEvents(new Date("2026-12-10T12:00:00Z")).map((e) => e.slug);
    const after = upcomingEvents(new Date("2026-12-12T12:00:00Z")).map((e) => e.slug);
    expect(before).toContain("luxembourg-blockchain-week");
    expect(after).not.toContain("luxembourg-blockchain-week");
  });
});

describe("formatEventWhen", () => {
  it("muestra hora local de Madrid en eventos con hora", () => {
    expect(formatEventWhen(meetup)).toContain("19:00–21:00");
  });

  it("muestra el rango de días (con el último día incluido) en eventos de día completo", () => {
    const text = formatEventWhen(conference);
    expect(text).toContain("6 jul");
    expect(text).toContain("7 jul 2027");
  });
});

describe("relativeWhen", () => {
  it("cuenta días hasta el evento", () => {
    expect(relativeWhen(meetup, new Date("2026-11-11T10:00:00+01:00"))).toBe("mañana");
    expect(relativeWhen(meetup, new Date("2026-11-07T10:00:00+01:00"))).toBe("en 5 días");
    expect(relativeWhen(meetup, new Date("2026-11-12T10:00:00+01:00"))).toBe("hoy");
    expect(relativeWhen(meetup, new Date("2026-11-12T20:00:00+01:00"))).toBe("en curso");
  });
});

describe("googleCalendarUrl", () => {
  it("usa UTC en eventos con hora y fechas sin hora en los de día completo", () => {
    expect(googleCalendarUrl(meetup)).toContain("dates=20261112T180000Z%2F20261112T200000Z");
    expect(googleCalendarUrl(conference)).toContain("dates=20270706%2F20270708");
  });
});

describe("toICS", () => {
  const now = new Date("2026-10-08T00:00:00Z");

  it("genera un VCALENDAR válido con CRLF", () => {
    const ics = toICS([meetup], { domain: "ssba.es", now });
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("UID:meetup-test@ssba.es");
    expect(ics).toContain("DTSTART:20261112T180000Z");
  });

  it("escapa comas, punto y coma y saltos de línea", () => {
    const ics = toICS([meetup], { domain: "ssba.es", now });
    expect(ics).toContain("SUMMARY:Meetup\\, pizza\\; networking");
    expect(ics).toContain("DESCRIPTION:Línea 1\\nLínea 2");
  });

  it("incluye recordatorios: día antes y hora antes (con hora), solo día antes (día completo)", () => {
    const timed = toICS([meetup], { domain: "ssba.es", now });
    expect(timed).toContain("TRIGGER:-P1D");
    expect(timed).toContain("TRIGGER:-PT1H");

    const allDay = toICS([conference], { domain: "ssba.es", now });
    expect(allDay).toContain("DTSTART;VALUE=DATE:20270706");
    expect(allDay).toContain("DTEND;VALUE=DATE:20270708");
    expect(allDay).not.toContain("TRIGGER:-PT1H");
  });

  it("corta las líneas largas a 75 octetos", () => {
    const long = { ...meetup, description: "x".repeat(200) };
    const ics = toICS([long], { domain: "ssba.es", now });
    for (const line of ics.split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });
});
