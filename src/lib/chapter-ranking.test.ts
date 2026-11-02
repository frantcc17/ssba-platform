import { describe, expect, it } from "vitest";
import { modules } from "./academy";
import { rankChapters } from "./chapter-ranking";

const done = (slugs: string[]) =>
  slugs.map((slug) => ({ kind: "module", slug, completedAt: new Date("2026-11-01T00:00:00Z") }));

describe("clasificación de chapters", () => {
  const [m1, m2] = modules;
  const users = [
    { university: "UC3M", progress: done([m1.slug, m2.slug]) },
    { university: "uc3m", progress: done([m1.slug]) },
    { university: "UAH", progress: done([m1.slug]) },
    { university: "UAH", progress: [] },
    { university: "UCM", progress: done([m1.slug, m2.slug]) }, // solo 1 miembro: no sale
    { university: "Otra universidad", progress: done([m1.slug]) },
  ];

  it("suma puntos por universidad y ordena", () => {
    const r = rankChapters(users);
    expect(r.map((x) => x.short)).toEqual(["UC3M", "UAH"]);
    expect(r[0]).toMatchObject({ members: 2, points: m1.points * 2 + m2.points, slug: "uc3m" });
  });

  it("oculta universidades con un solo miembro", () => {
    expect(rankChapters(users).some((x) => x.short === "UCM")).toBe(false);
    expect(rankChapters(users, 1).some((x) => x.short === "UCM")).toBe(true);
  });
});
