"use client";

import { useEffect, useState } from "react";
import { bitDiff, sha256Hex } from "./sha256";
import { LabFrame, inputClass } from "./lab-frame";

/** Hash en directo: dos textos casi iguales dan hashes completamente distintos (efecto avalancha). */
export function HashPlayground() {
  const [a, setA] = useState("SSBA");
  const [b, setB] = useState("SSBa");
  const [ha, setHa] = useState("");
  const [hb, setHb] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([sha256Hex(a), sha256Hex(b)]).then(([x, y]) => {
      if (alive) {
        setHa(x);
        setHb(y);
      }
    });
    return () => {
      alive = false;
    };
  }, [a, b]);

  const diff = ha && hb ? bitDiff(ha, hb) : 0;

  return (
    <LabFrame
      title="Funciones hash en directo (SHA-256)"
      intro="Escribe en las dos cajas. Cambia una sola letra y mira cuánto cambia el hash."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { label: "Texto A", value: a, set: setA, hash: ha },
          { label: "Texto B", value: b, set: setB, hash: hb },
        ].map((x) => (
          <div key={x.label}>
            <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              {x.label}
              <input value={x.value} onChange={(e) => x.set(e.target.value)} className={`mt-1 ${inputClass}`} />
            </label>
            <p className="mt-2 break-all rounded-lg bg-slate-50 p-3 font-mono text-xs leading-relaxed text-navy">
              {x.hash.split("").map((c, i) => (
                <span key={i} className={ha && hb && ha[i] !== hb[i] ? "text-vermilion" : "text-slate-500"}>
                  {c}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-blue/5 p-4 text-sm text-slate-700">
        {a === b ? (
          <>Mismo texto, mismo hash: la función es <strong className="text-navy">determinista</strong>.</>
        ) : (
          <>
            Cambian <strong className="font-mono text-navy">{diff}</strong> de 256 bits (
            {Math.round((diff / 256) * 100)} %). Lo esperable es alrededor de la mitad: cualquier cambio,
            por pequeño que sea, produce un hash irreconocible.
          </>
        )}
      </div>
    </LabFrame>
  );
}
