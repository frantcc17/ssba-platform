"use client";

import { useEffect, useState } from "react";

const LABELS = ["días", "horas", "min", "seg"];

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86_400), Math.floor((s % 86_400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/**
 * Cuenta atrás hasta `to` (ISO). El servidor ya la pinta con su hora (así se
 * ve sin JavaScript y en buscadores); el navegador la corrige al primer segundo.
 */
export function Countdown({ to, dark = false }: { to: string; dark?: boolean }) {
  const target = Date.parse(to);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (target <= now) {
    return <p className={`font-mono text-sm ${dark ? "text-amber" : "text-cyan-700"}`}>¡Está pasando ahora!</p>;
  }
  const values = parts(target - now);

  return (
    <div className="flex gap-2" role="timer" aria-label={`Faltan ${values[0]} días`} suppressHydrationWarning>
      {LABELS.map((l, i) => (
        <div key={l} className={`min-w-[3.5rem] rounded-xl px-2 py-2 text-center ${dark ? "bg-white/10" : "bg-slate-100"}`}>
          <div className={`font-mono text-2xl font-semibold tabular-nums ${dark ? "text-white" : "text-navy"}`} suppressHydrationWarning>
            {String(values[i]).padStart(2, "0")}
          </div>
          <div className={`font-mono text-[10px] uppercase tracking-widest ${dark ? "text-white/60" : "text-slate-500"}`}>{l}</div>
        </div>
      ))}
    </div>
  );
}
