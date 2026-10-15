import { buildAchievements } from "@/lib/constants";
import { getPresence, presenceCount } from "@/lib/presence";

/** Color de acento de cada cifra, en el orden de `achievements`. */
const accents = ["#cf3b1b", "#7c5cff", "#0e8a96", "#3b6bff"];

export async function Metrics() {
  const achievements = buildAchievements(presenceCount(await getPresence()));
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 data-reveal className="mb-8 text-center font-display text-2xl font-semibold text-navy">
        ¿Qué ha conseguido SSBA?
      </h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {achievements.map((a, i) => (
          <div
            key={a.label}
            data-reveal
            style={{ transitionDelay: `${i * 80}ms` }}
            className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 text-center"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: accents[i % accents.length] }} />
            <div className="font-display text-4xl font-bold" style={{ color: accents[i % accents.length] }}>
              {a.value}
            </div>
            <div className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-500">{a.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
