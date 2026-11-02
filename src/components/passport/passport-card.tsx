import type { Passport } from "@/types";
import { levels } from "@/lib/passport";
import { Badge } from "@/components/ui";
import { TiltCard } from "@/components/marketing/tilt-card";
import { CountUp } from "@/components/ui/count-up";

export function PassportCard({ passport }: { passport: Passport }) {
  const idx = levels.findIndex((l) => l.name === passport.level);
  const next = levels[idx + 1];
  const pct = next ? Math.min(100, Math.round((passport.points / next.min) * 100)) : 100;

  // Tarjeta premium (borde de marca) que se inclina como una tarjeta física.
  return (
    <TiltCard>
    <div className="card-premium card-premium-dark grain rounded-2xl p-6 text-white">
      <div aria-hidden className="glow-brand absolute -right-16 -top-20 h-56 w-72 opacity-50" />
      <div className="relative">
      <p className="font-mono text-xs tracking-widest text-cyan-400">SSBA PASSPORT</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
        <p className="font-display text-3xl font-bold">{passport.level}</p>
        <p className="font-mono text-3xl font-semibold text-amber">
          <CountUp value={passport.points} />
          <span className="ml-1 text-sm font-normal text-slate-300">pts</span>
        </p>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded bg-white/20">
        <div className="h-full bg-amber" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 font-mono text-xs text-slate-300">
        {next
          ? `${passport.points} pts · faltan ${next.min - passport.points} para ${next.name}`
          : `${passport.points} pts · nivel máximo alcanzado`}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {passport.badges.length > 0 ? (
          passport.badges.map((b) => (
            <Badge key={b.id} className="border-white/20 text-slate-200">
              ◆ {b.label}
            </Badge>
          ))
        ) : (
          <p className="font-mono text-xs text-slate-400">
            Aún no tienes credenciales — ¡consigue tu primera en Academy!
          </p>
        )}
      </div>
      </div>
    </div>
    </TiltCard>
  );
}
