import { describe, it, expect } from "vitest";
import { modules, tracks } from "./academy";
import {
  computePoints,
  levelFor,
  isFundamentalsComplete,
  badgesFor,
  completedTrackSlugs,
  stageKey,
  TRACK_POINTS,
  LEGACY_FUNDAMENTALS,
  legacyCompletions,
} from "./progress-calc";

/** Todas las claves de etapa de un itinerario. */
const allStages = (slug: string) => {
  const t = tracks.find((x) => x.slug === slug)!;
  return t.stages.map((_, i) => stageKey(slug, i));
};

describe("computePoints", () => {
  it("es 0 sin progreso", () => {
    expect(computePoints([], [])).toBe(0);
  });

  it("suma los puntos de cada módulo completado", () => {
    const [a, b] = modules;
    expect(computePoints([a.slug, b.slug], [])).toBe(a.points + b.points);
  });

  it(`suma ${TRACK_POINTS} solo cuando TODAS las etapas de un itinerario están hechas`, () => {
    const t = tracks[0];
    const stages = allStages(t.slug);
    expect(computePoints([], stages.slice(0, -1))).toBe(0); // falta una
    expect(computePoints([], stages)).toBe(TRACK_POINTS); // completo
  });

  it("ignora slugs desconocidos", () => {
    expect(computePoints(["no-existe"], ["tampoco#0"])).toBe(0);
  });

  it("acepta Set o array indistintamente", () => {
    const arr = computePoints([modules[0].slug], []);
    const set = computePoints(new Set([modules[0].slug]), new Set());
    expect(arr).toBe(set);
  });
});

describe("completedTrackSlugs", () => {
  it("vacío si no hay etapas", () => {
    expect(completedTrackSlugs([])).toEqual([]);
  });
  it("incluye el itinerario solo con todas sus etapas", () => {
    const t = tracks[1];
    const stages = allStages(t.slug);
    expect(completedTrackSlugs(stages.slice(0, 1))).not.toContain(t.slug);
    expect(completedTrackSlugs(stages)).toContain(t.slug);
  });
});

describe("levelFor", () => {
  it("Member en 0 puntos", () => {
    expect(levelFor(0)).toBe("Member");
  });
  it("Builder al llegar a 100", () => {
    expect(levelFor(100)).toBe("Builder");
    expect(levelFor(99)).toBe("Member");
  });
  it("Fellow con muchos puntos", () => {
    expect(levelFor(99999)).toBe("Fellow");
  });
});

describe("isFundamentalsComplete", () => {
  it("false si falta algún módulo", () => {
    expect(isFundamentalsComplete(modules.slice(0, -1).map((m) => m.slug))).toBe(
      false,
    );
  });
  it("true con todos los módulos", () => {
    expect(isFundamentalsComplete(modules.map((m) => m.slug))).toBe(true);
  });
});

describe("badgesFor", () => {
  it("sin badges al empezar", () => {
    expect(badgesFor(new Set(), new Set())).toHaveLength(0);
  });

  it("badge de Fundamentals al completar todos los módulos", () => {
    const badges = badgesFor(new Set(modules.map((m) => m.slug)), new Set());
    expect(badges.some((b) => b.id === "cert-fundamentals")).toBe(true);
  });

  it("un badge por itinerario con todas sus etapas hechas", () => {
    const t = tracks[0];
    const badges = badgesFor(new Set(), new Set(allStages(t.slug)));
    expect(badges).toHaveLength(1);
    expect(badges[0].id).toBe(`track-${t.slug}`);
    expect(badges[0].onChain).toBe(false);
  });

  it("no da badge de itinerario si falta una etapa", () => {
    const t = tracks[0];
    const partial = allStages(t.slug).slice(0, -1);
    expect(badgesFor(new Set(), new Set(partial))).toHaveLength(0);
  });
});

describe("temario anterior a la ampliación", () => {
  const before = new Date("2026-06-01T00:00:00Z");
  const after = new Date("2027-01-01T00:00:00Z");
  const rows = (slugs: string[], kind: string, at: Date) => slugs.map((slug) => ({ kind, slug, completedAt: at }));

  it("conserva Fundamentals a quien completó los 8 módulos originales antes de la fecha", () => {
    const legacy = legacyCompletions(rows(LEGACY_FUNDAMENTALS, "module", before));
    expect(legacy.fundamentals).toBe(true);
    expect(isFundamentalsComplete(LEGACY_FUNDAMENTALS, legacy)).toBe(true);
  });

  it("no lo concede si los completó después de la ampliación", () => {
    const legacy = legacyCompletions(rows(LEGACY_FUNDAMENTALS, "module", after));
    expect(legacy.fundamentals).toBe(false);
    expect(isFundamentalsComplete(LEGACY_FUNDAMENTALS, legacy)).toBe(false);
  });

  it("conserva un itinerario completado con sus 4 etapas originales", () => {
    const stages = [0, 1, 2, 3].map((i) => stageKey("defi", i));
    const legacy = legacyCompletions(rows(stages, "stage", before));
    expect(legacy.tracks).toEqual(["defi"]);
    expect(completedTrackSlugs(stages, legacy)).toContain("defi");
    expect(computePoints([], stages, legacy)).toBe(TRACK_POINTS);
  });
});
