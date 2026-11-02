/**
 * Pool de producto constante (x · y = k), el modelo de Uniswap v2. Lo usa el
 * simulador de la lección de AMMs.
 */
export const DEFAULT_FEE = 0.003;

/** Cantidad de Y que recibes al vender `dx` de X a un pool con reservas (x, y). */
export function swapOut(dx: number, x: number, y: number, fee = DEFAULT_FEE): number {
  if (dx <= 0) return 0;
  const k = x * y;
  return y - k / (x + dx * (1 - fee));
}

export type SwapQuote = {
  out: number;
  /** Precio antes de operar (Y por X). */
  spot: number;
  /** Precio medio que obtienes (Y por X). */
  execution: number;
  /** Precio del pool después de la operación. */
  after: number;
  /** Cuánto peor que el precio de partida, en tanto por uno (incluye la comisión). */
  impact: number;
};

export function quote(dx: number, x: number, y: number, fee = DEFAULT_FEE): SwapQuote {
  const out = swapOut(dx, x, y, fee);
  const spot = y / x;
  const execution = dx > 0 ? out / dx : spot;
  const after = (y - out) / (x + dx);
  return { out, spot, execution, after, impact: dx > 0 ? 1 - execution / spot : 0 };
}
