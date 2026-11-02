import { activeDays, buildHeatmap, streak } from "@/lib/activity";

const LEVELS = ["bg-slate-100", "bg-cyan-500/30", "bg-cyan-500/55", "bg-cyan-500/80", "bg-cyan-600"];
const level = (n: number) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4);
const DAYS = ["L", "", "X", "", "V", "", "D"];

function label(day: string, count: number) {
  const date = new Date(`${day}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
  return `${date}: ${count === 0 ? "sin actividad" : `${count} ${count === 1 ? "actividad" : "actividades"}`}`;
}

/** Mapa de actividad estilo GitHub: los días que has estudiado y tu racha. */
export function ActivityHeatmap({ dates, now = new Date() }: { dates: Date[]; now?: Date }) {
  const grid = buildHeatmap(dates, now, 20);
  const days = streak(dates, now);
  const total = activeDays(dates);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-navy">Tu actividad</h2>
          <p className="text-sm text-slate-500">Temas completados y autoevaluaciones, últimas 20 semanas.</p>
        </div>
        <div className="flex gap-4 text-right">
          <div>
            <p className="font-mono text-2xl font-semibold text-navy">
              {days}
              {days > 0 && <span aria-hidden> 🔥</span>}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">días de racha</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-navy">{total}</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">días activos</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-1 overflow-x-auto pb-1">
        <div className="mr-1 grid grid-rows-7 gap-1 font-mono text-[10px] leading-3 text-slate-500" aria-hidden>
          {DAYS.map((d, i) => (
            <span key={i} className="h-3">{d}</span>
          ))}
        </div>
        {grid.map((week) => (
          <div key={week[0].day} className="grid shrink-0 grid-rows-7 gap-1">
            {week.map((c) => (
              <span
                key={c.day}
                title={c.future ? undefined : label(c.day, c.count)}
                className={`h-3 w-3 rounded-[3px] ${c.future ? "bg-transparent" : LEVELS[level(c.count)]}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 font-mono text-[10px] text-slate-500" aria-hidden>
        Menos
        {LEVELS.map((l) => (
          <span key={l} className={`h-2.5 w-2.5 rounded-[3px] ${l}`} />
        ))}
        Más
      </div>
      <p className="sr-only">
        Racha actual de {days} días y {total} días con actividad en las últimas 20 semanas.
      </p>
      {days === 0 && (
        <p className="mt-3 text-sm text-slate-600">
          Completa un tema o una autoevaluación hoy para empezar una racha.
        </p>
      )}
    </section>
  );
}
