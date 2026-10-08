import type { Passport } from "@/types";
import { levels } from "@/lib/passport";
import { Badge } from "@/components/ui";

export function PassportCard({ passport }: { passport: Passport }) {
  const idx = levels.findIndex((l) => l.name === passport.level);
  const next = levels[idx + 1];
  const pct = next ? Math.min(100, Math.round((passport.points / next.min) * 100)) : 100;

  return (
    <div className="overflow-hidden rounded-2xl bg-navy p-6 text-white">
      <p className="font-mono text-xs tracking-widest text-cyan-400">SSBA PASSPORT</p>
      <p className="mt-2 font-display text-3xl font-bold">{passport.level}</p>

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
  );
}
