"use client";

import { useState } from "react";
import { quote } from "@/lib/amm";
import { LabFrame } from "./lab-frame";

const X = 100; // ETH en el pool
const Y = 300_000; // USDC en el pool

const usd = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 0 });

/** Curva x·y=k: desliza el tamaño de la venta y mira cómo empeora el precio. */
export function AmmSimulator() {
  const [dx, setDx] = useState(5);
  const q = quote(dx, X, Y);

  // Curva en un SVG de 320×200: x de 40 a 260 ETH, y = k/x.
  const k = X * Y;
  const sx = (x: number) => 20 + ((x - 40) / 220) * 290;
  const sy = (y: number) => 190 - ((y - k / 260) / (k / 40 - k / 260)) * 175;
  const curve = Array.from({ length: 60 }, (_, i) => {
    const x = 40 + (i / 59) * 220;
    return `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(k / x).toFixed(1)}`;
  }).join(" ");
  const x2 = X + dx;

  return (
    <LabFrame
      title="Simulador de un pool AMM (x · y = k)"
      intro="Un pool con 100 ETH y 300.000 USDC. Elige cuántos ETH vendes: cuanto mayor la operación respecto al pool, peor precio (deslizamiento)."
    >
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div>
          <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Vendes <strong className="text-navy">{dx} ETH</strong>
            <input
              type="range"
              min={0.5}
              max={60}
              step={0.5}
              value={dx}
              onChange={(e) => setDx(Number(e.target.value))}
              className="mt-3 w-full accent-blue"
            />
          </label>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            {[
              ["Recibes", `${usd(q.out)} USDC`],
              ["Precio de partida", `${usd(q.spot)} $/ETH`],
              ["Tu precio medio", `${usd(q.execution)} $/ETH`],
              ["Precio tras operar", `${usd(q.after)} $/ETH`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-slate-50 p-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</dt>
                <dd className="mt-1 font-mono text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <p
            className={`mt-3 rounded-lg p-3 text-sm ${
              q.impact > 0.05 ? "bg-vermilion/10 text-vermilion" : q.impact > 0.01 ? "bg-amber/15 text-navy" : "bg-cyan-50 text-cyan-700"
            }`}
          >
            Deslizamiento (con la comisión del 0,3 %): <strong>{(q.impact * 100).toFixed(2)} %</strong>
            {q.impact > 0.05 && " — en un DEX real pondrías un límite de deslizamiento para no aceptar esto."}
          </p>
        </div>

        <svg viewBox="0 0 320 210" className="w-full rounded-xl bg-[#0d1b36]" role="img" aria-label="Curva de producto constante con el punto antes y después de la operación">
          <path d={curve} fill="none" stroke="#57d9e0" strokeWidth="2" />
          <line x1={sx(X)} y1={sy(Y)} x2={sx(x2)} y2={sy(k / x2)} stroke="#ffb020" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx={sx(X)} cy={sy(Y)} r="5" fill="#ffffff" />
          <circle cx={sx(x2)} cy={sy(k / x2)} r="6" fill="#ff6a45" />
          <text x="20" y="16" fontSize="10" fill="#ffffff" fillOpacity="0.6" fontFamily="monospace">USDC</text>
          <text x="280" y="204" fontSize="10" fill="#ffffff" fillOpacity="0.6" fontFamily="monospace">ETH</text>
          <text x={sx(X) + 8} y={sy(Y) - 6} fontSize="10" fill="#ffffff" fontFamily="monospace">antes</text>
          <text x={sx(x2) + 8} y={sy(k / x2) - 6} fontSize="10" fill="#ff6a45" fontFamily="monospace">después</text>
        </svg>
      </div>
    </LabFrame>
  );
}
