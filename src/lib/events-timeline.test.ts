import { describe, expect, it } from "vitest";
import { groupByMonth } from "./events-timeline";

const now = new Date("2026-11-02T12:00:00Z");

describe("groupByMonth", () => {
  it("ordena desde el mes actual y deja las citas sin mes al final", () => {
    const groups = groupByMonth(
      [
        { slug: "mayo", month: 5 },
        { slug: "mensual" },
        { slug: "dic", month: 12, nextEdition: { start: "2026-12-08", end: "2026-12-11" } },
      ],
      new Set(["dic"]),
      now,
    );
    expect(groups.map((g) => g.label)).toEqual(["Diciembre 2026", "Mayo 2027", "Todo el curso"]);
    expect(groups[0].events[0].confirmed).toBe(true);
    expect(groups[1].events[0].confirmed).toBe(false);
  });

  it("la fecha confirmada manda sobre el mes habitual", () => {
    const [g] = groupByMonth(
      [{ slug: "x", month: 5, nextEdition: { start: "2027-06-01", end: "2027-06-02" } }],
      new Set(["x"]),
      now,
    );
    expect(g.label).toBe("Junio 2027");
  });
});
