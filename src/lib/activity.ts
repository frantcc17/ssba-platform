/**
 * Mapa de actividad del panel (estilo GitHub): días en que el miembro ha
 * estudiado (temas completados, autoevaluaciones) y su racha. Los días se
 * cuentan en hora de España.
 */
const TZ = "Europe/Madrid";
const DAY_MS = 86_400_000;

/** "2026-11-02" en hora de España. */
export function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

function addDays(key: string, n: number): string {
  const t = Date.parse(`${key}T12:00:00Z`) + n * DAY_MS;
  return new Date(t).toISOString().slice(0, 10);
}

/** Lunes = 0 … domingo = 6. */
function weekday(key: string): number {
  return (new Date(`${key}T12:00:00Z`).getUTCDay() + 6) % 7;
}

export type HeatCell = { day: string; count: number; future: boolean };

/**
 * Rejilla de `weeks` columnas (semanas, de lunes a domingo) que termina en la
 * semana de `today`. Cada celda lleva el nº de actividades de ese día.
 */
export function buildHeatmap(dates: Date[], today: Date, weeks = 20): HeatCell[][] {
  const counts = new Map<string, number>();
  for (const d of dates) {
    const k = dayKey(d);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const todayKey = dayKey(today);
  const start = addDays(todayKey, -weekday(todayKey) - (weeks - 1) * 7);
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const day = addDays(start, w * 7 + d);
      return { day, count: counts.get(day) ?? 0, future: day > todayKey };
    }),
  );
}

/** Días seguidos con actividad, terminando hoy (o ayer, si hoy aún no ha estudiado). */
export function streak(dates: Date[], today: Date): number {
  const days = new Set(dates.map(dayKey));
  let cursor = dayKey(today);
  if (!days.has(cursor)) cursor = addDays(cursor, -1);
  let n = 0;
  while (days.has(cursor)) {
    n++;
    cursor = addDays(cursor, -1);
  }
  return n;
}

/** Nº de días distintos con actividad. */
export function activeDays(dates: Date[]): number {
  return new Set(dates.map(dayKey)).size;
}
