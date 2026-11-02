import type { RecurringEvent } from "./events";

const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

export type TimelineGroup = {
  key: string;
  /** "Diciembre 2026" o "Todo el curso". */
  label: string;
  events: { slug: string; confirmed: boolean }[];
};

/**
 * Agrupa las delegaciones por mes empezando por el mes actual, para leer el
 * calendario como una línea de tiempo. El mes sale de la próxima edición si
 * está confirmada y, si no, del mes habitual; las citas sin mes van al final.
 */
export function groupByMonth(
  events: Pick<RecurringEvent, "slug" | "month" | "nextEdition">[],
  confirmed: Set<string>,
  now = new Date(),
): TimelineGroup[] {
  const thisMonth = now.getMonth() + 1;
  const thisYear = now.getFullYear();
  const groups = new Map<string, TimelineGroup & { sort: number }>();

  for (const e of events) {
    const isConfirmed = confirmed.has(e.slug) && !!e.nextEdition;
    let year: number | undefined;
    let month = e.month;
    if (isConfirmed) {
      const [y, m] = e.nextEdition!.start.split("-").map(Number);
      year = y;
      month = m;
    } else if (month) {
      year = month >= thisMonth ? thisYear : thisYear + 1;
    }

    const key = month && year ? `${year}-${String(month).padStart(2, "0")}` : "all-year";
    const sort = month && year ? year * 12 + month : Number.MAX_SAFE_INTEGER;
    const label = month && year ? `${MONTHS[month - 1]} ${year}` : "Todo el curso";
    const g = groups.get(key) ?? { key, label, sort, events: [] };
    g.events.push({ slug: e.slug, confirmed: isConfirmed });
    groups.set(key, g);
  }

  return [...groups.values()]
    .sort((a, b) => a.sort - b.sort)
    .map(({ key, label, events }) => ({ key, label, events }));
}
