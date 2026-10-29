import { describe, expect, it } from "vitest";
import { modules, tracks, type Subtopic } from "./academy";
import { deepSubtopics } from "./academy-content/deep";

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

describe("ficha pública", () => {
  it("cada módulo e itinerario tiene descripción, perfil, requisitos y 4+ objetivos", () => {
    for (const c of [...modules, ...tracks]) {
      expect(c.description.length, c.slug).toBeGreaterThan(80);
      expect(c.audience.length, c.slug).toBeGreaterThan(0);
      expect(c.prerequisites.length, c.slug).toBeGreaterThan(0);
      expect(c.outcomes.length, c.slug).toBeGreaterThanOrEqual(4);
    }
  });

  it("cada lección de Fundamentals tiene su resumen de una línea", () => {
    for (const m of modules) {
      for (const l of m.lessons) expect(l.summary, `${m.slug} · ${l.title}`).toBeTruthy();
    }
  });
});

describe("plantilla didáctica", () => {
  it("cada lección de Fundamentals tiene pregunta guía, práctica y errores frecuentes", () => {
    for (const m of modules) {
      for (const l of m.lessons) {
        const where = `${m.slug} · ${l.title}`;
        expect(l.question, where).toBeTruthy();
        expect(l.practice?.length, where).toBeGreaterThan(0);
        expect(l.mistakes?.length, where).toBeGreaterThan(0);
      }
    }
  });

  it("cada módulo tiene caso de estudio y entre 4 y 7 lecciones", () => {
    for (const m of modules) {
      expect(m.caseStudy?.content.length, m.slug).toBeGreaterThan(0);
      expect(m.lessons.length, m.slug).toBeGreaterThanOrEqual(4);
      expect(m.lessons.length, m.slug).toBeLessThanOrEqual(7);
    }
  });

  it("Fundamentals tiene 12 módulos numerados en orden", () => {
    expect(modules.map((m) => m.number)).toEqual(modules.map((_, i) => i + 1));
    expect(modules).toHaveLength(12);
  });
});

describe("itinerarios", () => {
  it("cada itinerario termina en un proyecto final con rúbrica", () => {
    for (const t of tracks) {
      const last = t.stages[t.stages.length - 1];
      expect(last.project?.rubric.length, t.slug).toBeGreaterThanOrEqual(4);
      expect(t.stages.length, t.slug).toBe(6);
    }
  });

  it("cada etapa tiene pregunta guía, práctica y errores frecuentes", () => {
    for (const t of tracks) {
      for (const st of t.stages) {
        const where = `${t.slug} · ${st.title}`;
        expect(st.question, where).toBeTruthy();
        expect(st.practice?.length, where).toBeGreaterThan(0);
        expect(st.mistakes?.length, where).toBeGreaterThan(0);
      }
    }
  });
});

describe("subtemas desarrollados", () => {
  it("cada bloque corresponde a una lección o etapa existente", () => {
    for (const [slug, byTitle] of Object.entries(deepSubtopics)) {
      const track = slug.startsWith("track:") ? tracks.find((t) => `track:${t.slug}` === slug) : undefined;
      const mod = modules.find((m) => m.slug === slug);
      expect(track ?? mod, slug).toBeTruthy();
      const titles = track ? track.stages.map((st) => st.title) : mod!.lessons.map((l) => l.title);
      for (const title of Object.keys(byTitle)) expect(titles, `${slug} · ${title}`).toContain(title);
    }
  });

  it("los subtemas desarrollados tienen al menos 4 conceptos y 2 párrafos de media", () => {
    for (const [slug, byTitle] of Object.entries(deepSubtopics)) {
      for (const [title, subs] of Object.entries(byTitle)) {
        expect(subs.length, `${slug} · ${title}`).toBeGreaterThanOrEqual(4);
        const paragraphs = subs.reduce((n, x) => n + x.content.length, 0);
        expect(paragraphs / subs.length, `${slug} · ${title}`).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("densidad del temario", () => {
  it("cada lección y cada etapa tiene al menos 4 subtemas", () => {
    for (const m of modules) for (const l of m.lessons) expect(l.subtopics?.length, `${m.slug} · ${l.title}`).toBeGreaterThanOrEqual(4);
    for (const t of tracks) for (const st of t.stages) expect(st.subtopics?.length, `${t.slug} · ${st.title}`).toBeGreaterThanOrEqual(4);
  });
});
