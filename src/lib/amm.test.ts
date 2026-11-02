import { describe, expect, it } from "vitest";
import { quote, swapOut } from "./amm";

describe("AMM de producto constante", () => {
  it("conserva k sin comisión", () => {
    const out = swapOut(10, 100, 300_000, 0);
    expect((100 + 10) * (300_000 - out)).toBeCloseTo(100 * 300_000, 3);
  });

  it("las operaciones grandes mueven más el precio", () => {
    const small = quote(1, 100, 300_000);
    const big = quote(30, 100, 300_000);
    expect(small.spot).toBe(3000);
    expect(small.impact).toBeGreaterThan(0.003 - 1e-9);
    expect(big.impact).toBeGreaterThan(small.impact);
    expect(big.after).toBeLessThan(big.spot);
  });

  it("sin operación no hay impacto", () => {
    expect(quote(0, 100, 300_000).impact).toBe(0);
  });
});
