"use client";

import { useEffect, useState } from "react";

const LABELS = ["días", "horas", "min", "seg"];

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86_400), Math.floor((s % 86_400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/** Cuenta atrás hasta `to` (ISO). Hasta que carga en el navegador muestra «--». */
export function Countdown({ to, dark = false }: { to: string; dark?: boolean }) {
  const target = Date.parse(to);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now !== null && target <= now) {
    return <p className={`font-mono text-sm ${dark ? "text-amber" : "text-cyan-700"}`}>¡Está pasando ahora!</p>;
  }
  const values = now === null ? null : parts(target - now);

  return (
    <div className="flex gap-2" role="timer" aria-label={values ? `Faltan ${values[0]} días` : "Cuenta atrás"}>
      {LABELS.map((l, i) => (
        <div key={l} className={`min-w-[3.5rem] rounded-xl px-2 py-2 text-center ${dark ? "bg-white/10" : "bg-slate-100"}`}>
          <div className={`font-mono text-2xl font-semibold tabular-nums ${dark ? "text-white" : "text-navy"}`}>
            {values ? String(values[i]).padStart(2, "0") : "--"}
          </div>
          <div className={`font-mono text-[10px] uppercase tracking-widest ${dark ? "text-white/60" : "text-slate-500"}`}>{l}</div>
        </div>
      ))}
    </div>
  );
}
