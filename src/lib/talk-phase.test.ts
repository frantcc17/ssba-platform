import { describe, expect, it } from "vitest";
import { parseDay, parseLink, talkPhase, toDayInput } from "./talk-phase";

describe("talkPhase", () => {
  it("sin día, la charla sigue en proceso", () => {
    expect(talkPhase(null)).toBe("en-proceso");
  });

  it("el mismo día sigue en proceso y al día siguiente está finalizada", () => {
    const day = new Date("2026-11-20T00:00:00Z");
    expect(talkPhase(day, new Date("2026-11-20T19:00:00Z"))).toBe("en-proceso");
    expect(talkPhase(day, new Date("2026-11-21T00:00:00Z"))).toBe("finalizada");
  });
});

describe("parseDay y toDayInput", () => {
  it("convierte el valor de un input de fecha y vuelve", () => {
    const d = parseDay("2026-11-20");
    expect(d?.toISOString()).toBe("2026-11-20T00:00:00.000Z");
    expect(toDayInput(d)).toBe("2026-11-20");
  });

  it("vacío es null e inválido es undefined", () => {
    expect(parseDay("")).toBeNull();
    expect(parseDay("20/11/2026")).toBeUndefined();
  });
});

describe("parseLink", () => {
  it("acepta http(s) y rechaza otros esquemas", () => {
    expect(parseLink("https://youtu.be/abc")).toBe("https://youtu.be/abc");
    expect(parseLink("")).toBeNull();
    expect(parseLink("javascript:alert(1)")).toBeUndefined();
    expect(parseLink("no es un enlace")).toBeUndefined();
  });
});
