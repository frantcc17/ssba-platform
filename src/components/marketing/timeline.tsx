import Link from "next/link";
import { news, type NewsItem } from "@/lib/home-content";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

const categoryColor: Record<NewsItem["category"], string> = {
  "University Tour": "#cf3b1b",
  Hackathon: "#7c5cff",
  Research: "#0e8a96",
};

function formatDate(date: string) {
  const [y, m] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * Hitos de SSBA en una línea de tiempo horizontal, de más antiguo a más
 * reciente, con lo que está por llegar al final ("Próximamente").
 * En móvil se desliza con el dedo.
 */
export function Timeline() {
  const today = currentMonth();
  const items = [...news].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-vermilion">Nuestro recorrido</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Últimos hitos</h2>
        </div>
        <Link href="/about/blog" className="text-sm text-blue">
          Ver todas las novedades →
        </Link>
      </div>

      <div data-reveal className="relative mt-10">
        {/* Línea base */}
        <div aria-hidden className="absolute left-0 right-0 top-[11px] h-0.5 bg-gradient-to-r from-vermilion via-violet to-cyan opacity-40" />

        <ol className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]">
          {items.map((n) => {
            const upcoming = n.date > today;
            const color = categoryColor[n.category];
            return (
              <li key={n.title} className="relative w-72 shrink-0 snap-start pt-9">
                {/* Punto del hito */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white"
                  style={{ borderColor: color }}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${upcoming ? "animate-pulse" : ""}`}
                    style={{ backgroundColor: color }}
                  />
                </span>

                <p className="font-mono text-xs text-slate-500">
                  {formatDate(n.date)}
                  {upcoming && (
                    <span className="ml-2 rounded-full bg-amber px-2 py-0.5 text-[11px] uppercase text-navy">
                      Próximamente
                    </span>
                  )}
                </p>

                <Link
                  href={n.href}
                  className="group mt-3 block rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ borderTopColor: color, borderTopWidth: 3 }}
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color }}>
                    {n.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg leading-snug text-navy group-hover:text-blue">
                    {n.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{n.summary}</p>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
