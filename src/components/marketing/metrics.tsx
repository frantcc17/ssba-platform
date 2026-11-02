import { buildAchievements } from "@/lib/constants";
import { getPresence, presenceCount } from "@/lib/presence";
import { splitStat } from "@/lib/stats";
import { CountUp } from "@/components/ui/count-up";

/** Color de acento de cada cifra, en el orden de `achievements`. */
const accents = ["#cf3b1b", "#7c5cff", "#0e8a96", "#3b6bff"];

export async function Metrics() {
  const achievements = buildAchievements(presenceCount(await getPresence()));
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 data-reveal className="mb-8 text-center font-display text-2xl font-semibold text-navy">
        ¿Qué ha conseguido SSBA?
      </h2>
      <div data-stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {achievements.map((a, i) => {
          const stat = splitStat(a.value);
          const color = accents[i % accents.length];
          return (
            <div
              key={a.label}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-7 text-center"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: color }} />
              <span
                aria-hidden
                className="absolute -bottom-10 left-1/2 h-20 w-32 -translate-x-1/2 rounded-full opacity-15 blur-2xl"
                style={{ backgroundColor: color }}
              />
              <div className="relative font-mono text-5xl font-semibold tracking-tight sm:text-6xl" style={{ color }}>
                {stat ? <CountUp value={stat.value} suffix={stat.suffix} /> : a.value}
              </div>
              <div className="relative mt-2 font-mono text-xs uppercase tracking-wider text-slate-500">{a.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
