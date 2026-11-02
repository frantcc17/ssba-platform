import { describe, expect, it } from "vitest";
import { ago, parseBtc, parseEth } from "./live-chain";

describe("blockchain en directo", () => {
  it("lee el último bloque de Bitcoin", () => {
    expect(parseBtc([{ height: 920000, timestamp: 1_700_000_000, tx_count: 3500 }], { halfHourFee: 4 })).toEqual({
      height: 920000,
      time: 1_700_000_000_000,
      txs: 3500,
      fee: 4,
    });
    expect(parseBtc([], null)).toBeNull();
  });

  it("lee el último bloque de Ethereum en hexadecimal", () => {
    const s = parseEth({ number: "0x10", timestamp: "0x64", transactions: ["a", "b"] }, "0x77359400");
    expect(s).toEqual({ height: 16, time: 100_000, txs: 2, fee: 2 });
    expect(parseEth(null, null)).toBeNull();
  });

  it("formatea la antigüedad", () => {
    expect(ago(0, 12_000)).toBe("hace 12 s");
    expect(ago(0, 4 * 60_000)).toBe("hace 4 min");
    expect(ago(0, 2 * 3_600_000)).toBe("hace 2 h");
  });
});
