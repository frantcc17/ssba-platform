import Link from "next/link";
import { fillHistoryText, history } from "@/lib/history";
import { getPresence, presenceCount, presenceProvinces } from "@/lib/presence";

/**
 * «Nuestra historia»: los hitos de SSBA de Europa a toda España. En móvil se
 * leen en vertical; en escritorio, en una línea horizontal.
 */
export async function OurHistory() {
  const presence = await getPresence();
  const counts = {
    universities: presenceCount(presence),
    provinces: presenceProvinces(presence).size,
  };

  return (
    <section data-reveal className="mx-auto max-w-5xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-vermilion">Nuestra historia</p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">
        De Europa a toda España
      </h2>

      <ol className="relative mt-10 grid gap-8 lg:grid-cols-4 lg:gap-6">
        {/* Línea que une los hitos: vertical en móvil, horizontal en escritorio */}
        <span
          aria-hidden
          className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-gradient-to-b from-violet via-vermilion to-cyan opacity-40 lg:bottom-auto lg:left-2 lg:right-2 lg:top-[11px] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r"
        />
        {history.map((m, i) => {
          const card = (
            <>
              <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: m.color }}>
                {String(i + 1).padStart(2, "0")} · {m.when}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-navy">{m.place}</h3>
              <p className="mt-2 text-sm text-slate-600">{fillHistoryText(m.text, counts)}</p>
            </>
          );
          const cardClass =
            "block h-full rounded-xl border border-slate-200 bg-white p-5";
          return (
            <li key={m.place} className="relative pl-10 lg:pl-0 lg:pt-10">
              <span
                aria-hidden
                className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white"
                style={{ borderColor: m.color }}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
              </span>
              {m.href ? (
                <Link
                  href={m.href}
                  className={`${cardClass} group transition hover:-translate-y-0.5 hover:shadow-lg`}
                  style={{ borderTopColor: m.color, borderTopWidth: 3 }}
                >
                  {card}
                </Link>
              ) : (
                <div className={cardClass} style={{ borderTopColor: m.color, borderTopWidth: 3 }}>
                  {card}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
