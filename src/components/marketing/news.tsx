import Link from "next/link";
import { news, type NewsItem } from "@/lib/home-content";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

/** Portada por categoría (hasta tener fotos reales de cada noticia). */
const covers: Record<NewsItem["category"], { bg: string; mark: string }> = {
  Research: { bg: "from-navy to-[#1f3f8f]", mark: "R" },
  "University Tour": { bg: "from-navy to-[#14606b]", mark: "U" },
  Hackathon: { bg: "from-navy to-[#7a3d12]", mark: "H" },
};

function formatDate(date: string) {
  const [y, m] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

/** Más recientes primero; lo que aún no ha llegado va al final, como "Próximamente". */
function sortedNews() {
  const today = currentMonth();
  const past = news.filter((n) => n.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = news.filter((n) => n.date > today).sort((a, b) => a.date.localeCompare(b.date));
  return { items: [...past, ...upcoming], today };
}

export function NewsGrid({ limit }: { limit?: number }) {
  const { items, today } = sortedNews();
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.slice(0, limit).map((n) => {
        const upcoming = n.date > today;
        const cover = covers[n.category];
        return (
          <Link
            key={n.title}
            href={n.href}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 transition hover:border-blue hover:shadow-md"
          >
            <div
              className={`relative flex aspect-[16/9] items-end bg-gradient-to-br p-5 ${cover.bg}`}
            >
              <span
                aria-hidden
                className="absolute right-4 top-1 font-display text-8xl font-bold text-white/10"
              >
                {cover.mark}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                {n.category}
              </span>
              {upcoming && (
                <span className="absolute left-4 top-4 rounded-full bg-amber px-2 py-0.5 font-mono text-[10px] uppercase text-navy">
                  Próximamente
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg text-navy group-hover:text-blue">{n.title}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-600">{n.summary}</p>
              <p className="mt-3 font-mono text-xs text-slate-400">{formatDate(n.date)}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function News() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8 flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-semibold text-navy">
          Últimas novedades
        </h2>
        <Link href="/about/blog" className="text-sm text-blue">
          Ver todo →
        </Link>
      </div>
      <NewsGrid limit={3} />
    </section>
  );
}
