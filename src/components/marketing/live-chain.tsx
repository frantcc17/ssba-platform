"use client";

import { useEffect, useState } from "react";
import {
  BTC_BLOCKS_URL,
  BTC_FEES_URL,
  ETH_RPC_URLS,
  ago,
  parseBtc,
  parseEth,
  type ChainSnapshot,
} from "@/lib/live-chain";

const REFRESH_MS = 20_000;

async function getJson(url: string, init?: RequestInit) {
  const res = await fetch(url, { ...init, cache: "no-store" });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}

async function fetchBtc() {
  const [blocks, fees] = await Promise.all([getJson(BTC_BLOCKS_URL), getJson(BTC_FEES_URL)]);
  return parseBtc(blocks, fees);
}

async function rpc(url: string, method: string, params: unknown[]) {
  const body = await getJson(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  return body.result;
}

async function fetchEth() {
  for (const url of ETH_RPC_URLS) {
    try {
      const [block, gas] = await Promise.all([
        rpc(url, "eth_getBlockByNumber", ["latest", false]),
        rpc(url, "eth_gasPrice", []),
      ]);
      const snap = parseEth(block, gas);
      if (snap) return snap;
    } catch {
      // Prueba el siguiente nodo público.
    }
  }
  return null;
}

function Chain({
  name,
  color,
  snap,
  feeUnit,
  now,
}: {
  name: string;
  color: string;
  snap: ChainSnapshot | null | undefined;
  feeUnit: string;
  now: number;
}) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3">
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" style={{ backgroundColor: color }} />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">{name}</p>
        {snap ? (
          <p className="truncate font-mono text-sm text-white">
            Bloque <span className="font-semibold">#{snap.height.toLocaleString("es-ES")}</span>
            <span className="text-white/60"> · {ago(snap.time, now)} · {snap.txs.toLocaleString("es-ES")} tx · {snap.fee} {feeUnit}</span>
          </p>
        ) : (
          <p className="font-mono text-sm text-white/50">{snap === null ? "Sin conexión" : "Cargando…"}</p>
        )}
      </div>
    </div>
  );
}

/**
 * Último bloque de Bitcoin y de Ethereum, cuánto hace que se produjo y la
 * comisión actual. Datos públicos (mempool.space y un nodo RPC público), sin
 * claves ni cookies; se refresca cada 20 s mientras la pestaña está visible.
 */
export function LiveChain() {
  const [btc, setBtc] = useState<ChainSnapshot | null | undefined>(undefined);
  const [eth, setEth] = useState<ChainSnapshot | null | undefined>(undefined);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let alive = true;
    const load = () => {
      if (document.visibilityState !== "visible") return;
      fetchBtc().then((s) => alive && setBtc(s)).catch(() => alive && setBtc((p) => p ?? null));
      fetchEth().then((s) => alive && setEth(s)).catch(() => alive && setEth((p) => p ?? null));
    };
    load();
    const poll = setInterval(load, REFRESH_MS);
    const clock = setInterval(() => setNow(Date.now()), 1000);
    document.addEventListener("visibilitychange", load);
    return () => {
      alive = false;
      clearInterval(poll);
      clearInterval(clock);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  return (
    <div className="grain relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur">
      <div className="flex flex-col divide-y divide-white/10 sm:flex-row sm:divide-x sm:divide-y-0">
        <Chain name="Bitcoin" color="#f7931a" snap={btc} feeUnit="sat/vB" now={now} />
        <Chain name="Ethereum" color="#8aa6ff" snap={eth} feeUnit="gwei" now={now} />
      </div>
      <p className="border-t border-white/10 px-4 py-1.5 text-right font-mono text-[10px] uppercase tracking-widest text-white/40">
        En directo · mempool.space y nodo público de Ethereum
      </p>
    </div>
  );
}
