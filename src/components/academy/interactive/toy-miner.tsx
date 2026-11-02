"use client";

import { useRef, useState } from "react";
import { sha256Hex } from "./sha256";
import { LabFrame, inputClass } from "./lab-frame";

const BATCH = 400;

/**
 * Minero de juguete: busca un nonce tal que SHA-256(datos + nonce) empiece por
 * N ceros hexadecimales. Cada cero más multiplica por 16 el trabajo esperado.
 */
export function ToyMiner() {
  const [data, setData] = useState("Bloque 1: Ana paga 2 BTC a Luis");
  const [difficulty, setDifficulty] = useState(3);
  const [running, setRunning] = useState(false);
  const [state, setState] = useState<{ nonce: number; hash: string; found: boolean; ms: number } | null>(null);
  const stop = useRef(false);

  async function mine() {
    stop.current = false;
    setRunning(true);
    const target = "0".repeat(difficulty);
    const start = performance.now();
    let nonce = 0;
    while (!stop.current) {
      for (let i = 0; i < BATCH; i++, nonce++) {
        const hash = await sha256Hex(`${data}${nonce}`);
        if (hash.startsWith(target)) {
          setState({ nonce, hash, found: true, ms: performance.now() - start });
          setRunning(false);
          return;
        }
        if (i === BATCH - 1) setState({ nonce, hash, found: false, ms: performance.now() - start });
      }
      await new Promise((r) => setTimeout(r, 0)); // deja respirar a la página
    }
    setRunning(false);
  }

  const rate = state && state.ms > 0 ? Math.round((state.nonce + 1) / (state.ms / 1000)) : 0;

  return (
    <LabFrame
      title="Mina un bloque (prueba de trabajo)"
      intro="Tu navegador probará nonces hasta encontrar un hash que empiece por tantos ceros como pidas. Así trabaja un minero, a escala diminuta."
    >
      <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
        Datos del bloque
        <input
          value={data}
          disabled={running}
          onChange={(e) => {
            setData(e.target.value);
            setState(null);
          }}
          className={`mt-1 ${inputClass}`}
        />
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Dificultad</span>
        {[1, 2, 3, 4, 5].map((d) => (
          <button
            key={d}
            type="button"
            disabled={running}
            onClick={() => {
              setDifficulty(d);
              setState(null);
            }}
            aria-pressed={difficulty === d}
            className={`min-h-11 min-w-11 rounded-lg border font-mono text-sm transition ${
              difficulty === d ? "border-navy bg-navy text-white" : "border-slate-300 text-slate-600 hover:border-navy"
            }`}
          >
            {d}
          </button>
        ))}
        <span className="text-xs text-slate-500">≈ {(16 ** difficulty).toLocaleString("es-ES")} intentos de media</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {running ? (
          <button
            type="button"
            onClick={() => (stop.current = true)}
            className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            Parar
          </button>
        ) : (
          <button type="button" onClick={mine} className="min-h-11 rounded-lg bg-blue px-5 py-2 text-sm font-medium text-white hover:bg-blue/90">
            ⛏ Minar
          </button>
        )}
      </div>

      {state && (
        <div className={`mt-4 rounded-lg p-4 font-mono text-xs ${state.found ? "bg-cyan-50 text-cyan-700" : "bg-slate-50 text-slate-600"}`}>
          <p>
            nonce: <strong className="text-navy">{state.nonce.toLocaleString("es-ES")}</strong> · {rate.toLocaleString("es-ES")} hashes/s
          </p>
          <p className="mt-1 break-all">
            hash:{" "}
            <span className="text-vermilion">{state.hash.slice(0, difficulty)}</span>
            {state.hash.slice(difficulty)}
          </p>
          {state.found && (
            <p className="mt-2 font-sans text-sm text-navy">
              ¡Bloque minado en {(state.ms / 1000).toFixed(1)} s! Hoy un bloque de Bitcoin necesita unos 19-20 ceros: cada uno
              multiplica el trabajo por 16, por eso hace falta hardware especializado.
            </p>
          )}
        </div>
      )}
    </LabFrame>
  );
}
