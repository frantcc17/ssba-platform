import { describe, it, expect } from "vitest";
import { modules, tracks } from "./academy";
import { stageKey } from "./progress-calc";
import { quizzes, getQuiz, getPublicQuiz, gradeQuiz, PASS_RATIO } from "./quizzes";

describe("quizzes", () => {
  it("hay un test para cada módulo de Fundamentals", () => {
    for (const m of modules) {
      expect(getQuiz(m.slug).length, `módulo ${m.slug}`).toBeGreaterThanOrEqual(8);
    }
  });

  it("cada pregunta tiene 2+ opciones y un índice de respuesta válido", () => {
    for (const [slug, qs] of Object.entries(quizzes)) {
      qs.forEach((q, i) => {
        expect(q.options.length, `${slug}#${i}`).toBeGreaterThanOrEqual(2);
        expect(q.answer, `${slug}#${i}`).toBeGreaterThanOrEqual(0);
        expect(q.answer, `${slug}#${i}`).toBeLessThan(q.options.length);
        expect(q.explain.length, `${slug}#${i}`).toBeGreaterThan(0);
      });
    }
  });

  it("no hay opciones duplicadas dentro de una pregunta", () => {
    for (const [slug, qs] of Object.entries(quizzes)) {
      qs.forEach((q, i) => {
        expect(new Set(q.options).size, `${slug}#${i}`).toBe(q.options.length);
      });
    }
  });

  it("el umbral de aprobado está entre 0 y 1", () => {
    expect(PASS_RATIO).toBeGreaterThan(0);
    expect(PASS_RATIO).toBeLessThanOrEqual(1);
  });

  it("getQuiz devuelve [] para un slug desconocido", () => {
    expect(getQuiz("no-existe")).toEqual([]);
  });

  it("al barajar, la respuesta correcta sigue apuntando a la misma opción", () => {
    for (const [slug, qs] of Object.entries(quizzes)) {
      getQuiz(slug).forEach((q, i) => {
        expect(q.options[q.answer], `${slug}#${i}`).toBe(qs[i].options[qs[i].answer]);
        expect([...q.options].sort(), `${slug}#${i}`).toEqual([...qs[i].options].sort());
      });
    }
  });

  it("la respuesta correcta no está siempre en la misma posición", () => {
    const positions = new Set(Object.keys(quizzes).flatMap((s) => getQuiz(s).map((q) => q.answer)));
    expect(positions.size).toBeGreaterThan(2);
  });

  it("el test público no incluye respuestas ni explicaciones", () => {
    const [slug] = Object.keys(quizzes);
    for (const q of getPublicQuiz(slug)) {
      expect(Object.keys(q).sort()).toEqual(["options", "q"]);
    }
  });
});

describe("gradeQuiz", () => {
  const [slug] = Object.keys(quizzes);
  const right = () => getQuiz(slug).map((q) => q.answer);

  it("aprueba con todas las respuestas correctas", () => {
    expect(gradeQuiz(slug, right())).toMatchObject({ passed: true, correct: right().length });
  });

  it("suspende con todas mal", () => {
    const wrong = getQuiz(slug).map((q) => (q.answer + 1) % q.options.length);
    expect(gradeQuiz(slug, wrong)).toMatchObject({ passed: false, correct: 0 });
  });

  it("rechaza intentos con un nº de respuestas o índices no válidos", () => {
    expect(gradeQuiz(slug, [])).toBeNull();
    expect(gradeQuiz(slug, right().map(() => 99))).toBeNull();
    expect(gradeQuiz(slug, right().map(() => 0.5))).toBeNull();
    expect(gradeQuiz("no-existe", [0])).toBeNull();
  });
});

describe("comprobaciones de etapa", () => {
  it("cada etapa de contenido de un itinerario tiene al menos 3 preguntas", () => {
    for (const t of tracks) {
      t.stages.forEach((st, i) => {
        if (st.project) return;
        expect(getQuiz(stageKey(t.slug, i)).length, `${t.slug}#${i}`).toBeGreaterThanOrEqual(3);
      });
    }
  });
});
