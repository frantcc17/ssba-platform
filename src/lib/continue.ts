import { modules, tracks } from "./academy";
import { stageKey } from "./progress-calc";

export type ContinueTarget = {
  /** "Fundamentals" o "Itinerario <título>". */
  course: string;
  title: string;
  href: string;
  /** Temas completados del curso y total. */
  done: number;
  total: number;
  /** true si aún no ha empezado nada. */
  fresh: boolean;
};

/**
 * Siguiente paso del alumno: la primera etapa pendiente de un itinerario ya
 * empezado y, si no hay, el siguiente módulo de Fundamentals. null si lo ha
 * terminado todo lo empezado y Fundamentals.
 */
export function continueTarget(progress: {
  moduleSlugs: Set<string>;
  stageSlugs: Set<string>;
}): ContinueTarget | null {
  for (const t of tracks) {
    const done = t.stages.filter((_, i) => progress.stageSlugs.has(stageKey(t.slug, i))).length;
    if (done === 0 || done === t.stages.length) continue;
    const i = t.stages.findIndex((_, i) => !progress.stageSlugs.has(stageKey(t.slug, i)));
    return {
      course: `Itinerario ${t.title}`,
      title: t.stages[i].title,
      href: `/dashboard/courses/${t.slug}#etapa-${i + 1}`,
      done,
      total: t.stages.length,
      fresh: false,
    };
  }

  const next = modules.find((m) => !progress.moduleSlugs.has(m.slug));
  if (!next) return null;
  const done = modules.filter((m) => progress.moduleSlugs.has(m.slug)).length;
  return {
    course: "Blockchain Fundamentals",
    title: next.title,
    href: `/dashboard/fundamentals/${next.slug}`,
    done,
    total: modules.length,
    fresh: done === 0 && progress.stageSlugs.size === 0,
  };
}
