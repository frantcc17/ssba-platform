import { describe, expect, it } from "vitest";
import { modules, tracks } from "./academy";
import { continueTarget } from "./continue";
import { stageKey } from "./progress-calc";

const empty = { moduleSlugs: new Set<string>(), stageSlugs: new Set<string>() };

describe("continueTarget", () => {
  it("sin progreso propone el primer módulo", () => {
    const t = continueTarget(empty)!;
    expect(t.href).toBe(`/dashboard/fundamentals/${modules[0].slug}`);
    expect(t.fresh).toBe(true);
  });

  it("sigue con el siguiente módulo pendiente", () => {
    const t = continueTarget({ ...empty, moduleSlugs: new Set([modules[0].slug]) })!;
    expect(t.title).toBe(modules[1].title);
    expect(t.done).toBe(1);
    expect(t.fresh).toBe(false);
  });

  it("prioriza un itinerario empezado y apunta a su etapa pendiente", () => {
    const tr = tracks[0];
    const t = continueTarget({ ...empty, stageSlugs: new Set([stageKey(tr.slug, 0)]) })!;
    expect(t.href).toBe(`/dashboard/courses/${tr.slug}#etapa-2`);
    expect(t.title).toBe(tr.stages[1].title);
  });

  it("null cuando todo está completado", () => {
    expect(continueTarget({ ...empty, moduleSlugs: new Set(modules.map((m) => m.slug)) })).toBeNull();
  });
});
