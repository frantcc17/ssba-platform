/**
 * "Mis cursos": único punto de entrada. Desde aquí se selecciona
 * Blockchain Fundamentals o un itinerario, cada uno con su progreso.
 */
import { modules, tracks } from "./academy";
import { stageKey } from "./progress-calc";

export type CourseTopic = {
  /** Identificador del LessonProgress para este tema. */
  kind: "module" | "stage";
  slug: string;
  title: string;
  detail?: string;
  /** Página de contenido del tema (si la hay). */
  href?: string;
};

export type Course = {
  slug: string; // "fundamentals" | <trackSlug>
  type: "fundamentals" | "track";
  title: string;
  subtitle: string;
  level: string;
  /** Página del curso dentro de "Mis cursos". */
  href: string;
  topics: CourseTopic[];
};

export function getCourses(): Course[] {
  const fundamentals: Course = {
    slug: "fundamentals",
    type: "fundamentals",
    title: "Blockchain Fundamentals",
    subtitle: "El curso base: de cero a construir.",
    level: "Intro",
    href: "/dashboard/courses/fundamentals",
    topics: modules.map((m) => ({
      kind: "module",
      slug: m.slug,
      title: `${String(m.number).padStart(2, "0")} · ${m.title}`,
      detail: m.summary,
      href: `/dashboard/fundamentals/${m.slug}`,
    })),
  };

  const trackCourses: Course[] = tracks.map((t) => ({
    slug: t.slug,
    type: "track",
    title: `Itinerario ${t.title}`,
    subtitle: t.tagline,
    level: t.level,
    href: `/dashboard/courses/${t.slug}`,
    topics: t.stages.map((s, i) => ({
      kind: "stage" as const,
      slug: stageKey(t.slug, i),
      title: s.title,
      detail: s.detail,
    })),
  }));

  return [fundamentals, ...trackCourses];
}

export function getCourse(slug: string): Course | undefined {
  return getCourses().find((c) => c.slug === slug);
}
