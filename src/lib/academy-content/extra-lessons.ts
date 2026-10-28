import type { LessonSection } from "../academy";
import { extraLessonsA, type ExtraLesson } from "./extra-lessons-a";
import { extraLessonsB } from "./extra-lessons-b";

const extraLessons: Record<string, ExtraLesson[]> = { ...extraLessonsA, ...extraLessonsB };

/**
 * Inserta las lecciones nuevas de un módulo tras la lección que indica cada una.
 * Se aplican en orden, así que una lección nueva puede ir tras otra nueva.
 */
export function withExtraLessons(slug: string, lessons: LessonSection[]): LessonSection[] {
  const out = [...lessons];
  for (const { after, lesson } of extraLessons[slug] ?? []) {
    const i = out.findIndex((l) => l.title === after);
    if (i === -1) throw new Error(`Lección «${after}» no encontrada en ${slug}`);
    out.splice(i + 1, 0, lesson);
  }
  return out;
}
