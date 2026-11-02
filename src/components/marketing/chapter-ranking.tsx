import Link from "next/link";
import { getChapterRanking } from "@/lib/community-stats";
import { MIN_MEMBERS } from "@/lib/chapter-ranking";

const MEDALS = ["🥇", "🥈", "🥉"];

/** Clasificación de chapters por puntos de Passport sumados (top 10). */
export async function ChapterRanking() {
  const rows = (await getChapterRanking()).slice(0, 10);
  if (rows.length === 0) return null;
  const max = Math.max(1, rows[0].points);

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div data-reveal className="mb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-vermilion">Competición sana</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy">Clasificación de chapters</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Puntos de Passport sumados por los miembros de cada universidad: cursos, itinerarios y
          certificados. Cada tema que completas suma para tu chapter.
        </p>
      </div>

      <ol data-stagger className="space-y-2">
        {rows.map((r, i) => (
          <li key={r.short}>
            <Link
              href={`/chapters/${r.slug}`}
              className={`group flex items-center gap-4 rounded-xl border px-4 py-3 transition hover:border-blue ${
                i === 0 ? "card-premium" : "border-slate-200 bg-white"
              }`}
            >
              <span className="w-8 shrink-0 text-center font-mono text-lg font-semibold text-navy">
                {MEDALS[i] ?? i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="truncate font-medium text-navy group-hover:text-blue">
                    {r.short} <span className="hidden text-sm font-normal text-slate-500 sm:inline">· {r.name}</span>
                  </p>
                  <p className="shrink-0 font-mono text-sm font-semibold text-navy">
                    {r.points.toLocaleString("es-ES")} pts
                  </p>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue to-cyan"
                    style={{ width: `${Math.max(4, (r.points / max) * 100)}%` }}
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-500">{r.members} miembros</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-slate-500">
        Se actualiza cada hora. Solo aparecen universidades con al menos {MIN_MEMBERS} miembros con el
        email confirmado.
      </p>
    </section>
  );
}
