import { describe, expect, it } from "vitest";
import { activeDays, buildHeatmap, dayKey, streak } from "./activity";

const at = (s: string) => new Date(`${s}T10:00:00Z`);
const today = at("2026-11-04"); // miércoles

describe("mapa de actividad", () => {
  it("usa el día de España", () => {
    expect(dayKey(new Date("2026-11-03T23:30:00Z"))).toBe("2026-11-04");
  });

  it("construye semanas de lunes a domingo que acaban en la de hoy", () => {
    const grid = buildHeatmap([at("2026-11-04"), at("2026-11-04"), at("2026-11-02")], today, 4);
    expect(grid).toHaveLength(4);
    const last = grid[3];
    expect(last[0].day).toBe("2026-11-02");
    expect(last[0].count).toBe(1);
    expect(last[2].count).toBe(2);
    expect(last[3].future).toBe(true);
  });

  it("cuenta la racha hasta hoy o ayer", () => {
    expect(streak([at("2026-11-04"), at("2026-11-03"), at("2026-11-01")], today)).toBe(2);
    expect(streak([at("2026-11-03"), at("2026-11-02")], today)).toBe(2);
    expect(streak([at("2026-11-01")], today)).toBe(0);
    expect(activeDays([at("2026-11-01"), at("2026-11-01")])).toBe(1);
  });
});
