import { describe, expect, it } from "vitest";
import { modules, tracks, type Subtopic } from "./academy";

const titles = (items: Subtopic[]): string[] =>
  items.flatMap((s) => [s.title, ...titles(s.branches ?? [])]);

describe("temario desplegable", () => {
  it("cada lección de Fundamentals tiene subtemas con contenido", () => {
    for (const m of modules) {
      for (const l of m.lessons) {
        expect(l.subtopics?.length, `${m.slug} · ${l.title}`).toBeGreaterThan(0);
        for (const s of l.subtopics!) expect(s.content.join("").length).toBeGreaterThan(0);
      }
    }
  });

  it("cada etapa de itinerario tiene subtemas", () => {
    for (const t of tracks) {
      for (const st of t.stages) expect(st.subtopics?.length, `${t.slug} · ${st.title}`).toBeGreaterThan(0);
    }
  });

  it("no hay títulos repetidos dentro de una misma lección (se usan como key)", () => {
    for (const u of [...modules.flatMap((m) => m.lessons), ...tracks.flatMap((t) => t.stages)]) {
      const all = titles(u.subtopics ?? []);
      expect(new Set(all).size, u.title).toBe(all.length);
    }
  });

  it("los vídeos de apoyo indican su fuente", () => {
    for (const c of [...modules, ...tracks]) {
      expect(c.videos.length, c.slug).toBeGreaterThan(0);
      for (const v of c.videos) {
        expect(v.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
        expect(v.source.length).toBeGreaterThan(0);
      }
    }
  });
});
