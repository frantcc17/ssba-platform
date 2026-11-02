/**
 * Widget «Blockchain en directo»: últimos bloques de Bitcoin (mempool.space)
 * y Ethereum (nodo RPC público), con APIs públicas sin clave.
 */
export const BTC_BLOCKS_URL = "https://mempool.space/api/v1/blocks";
export const BTC_FEES_URL = "https://mempool.space/api/v1/fees/recommended";
export const ETH_RPC_URLS = ["https://ethereum-rpc.publicnode.com", "https://eth.llamarpc.com"];

export type ChainSnapshot = {
  height: number;
  /** Momento del bloque (ms). */
  time: number;
  txs: number;
  /** Comisión: sat/vB en Bitcoin, gwei en Ethereum. */
  fee: number;
};

export function parseBtc(blocks: unknown, fees: unknown): ChainSnapshot | null {
  const b = Array.isArray(blocks) ? blocks[0] : null;
  const f = fees as { halfHourFee?: number } | null;
  if (!b || typeof b.height !== "number" || typeof b.timestamp !== "number") return null;
  return {
    height: b.height,
    time: b.timestamp * 1000,
    txs: Number(b.tx_count ?? 0),
    fee: Number(f?.halfHourFee ?? 0),
  };
}

const hex = (v: unknown) => (typeof v === "string" ? parseInt(v, 16) : NaN);

export function parseEth(block: unknown, gasPrice: unknown): ChainSnapshot | null {
  const b = block as { number?: string; timestamp?: string; transactions?: unknown[] } | null;
  const height = hex(b?.number);
  const time = hex(b?.timestamp);
  if (!Number.isFinite(height) || !Number.isFinite(time)) return null;
  const wei = hex(gasPrice);
  return {
    height,
    time: time * 1000,
    txs: b?.transactions?.length ?? 0,
    fee: Number.isFinite(wei) ? Math.round((wei / 1e9) * 100) / 100 : 0,
  };
}

/** "hace 12 s", "hace 4 min", "hace 1 h". */
export function ago(time: number, now: number): string {
  const s = Math.max(0, Math.round((now - time) / 1000));
  if (s < 60) return `hace ${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `hace ${m} min`;
  return `hace ${Math.floor(m / 60)} h`;
}
