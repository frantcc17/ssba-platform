import type { LessonSection, ModuleConcept, Perspective, TrackProject } from "@/lib/academy";
import { Collapsible, Paragraphs, SubtopicTree } from "@/components/academy/collapsible";
import { ExpandAll } from "@/components/academy/expand-all";
import { PerspectivesSection } from "@/components/academy/perspectives-section";
import { GuidingQuestion, LessonParts, ProjectBrief } from "@/components/academy/lesson-parts";

type Unit = Omit<LessonSection, "summary"> & { project?: TrackProject };

/**
 * Material de un módulo o itinerario, todo desplegable: perspectivas,
 * conceptos y cada lección/etapa con sus subtemas y ramificaciones.
 * Se pliega por defecto (salvo la primera lección) para que el temario
 * pueda crecer sin convertirse en un muro de texto.
 */
export function CourseMaterial({
  perspectives,
  concepts,
  units,
  unitsTitle,
  unitsIntro,
  anchorPrefix,
  unitFooter,
}: {
  perspectives: Perspective[];
  concepts: ModuleConcept[];
  units: Unit[];
  unitsTitle: string;
  unitsIntro: string;
  /** Prefijo de los anclajes de cada lección/etapa ("leccion" → #leccion-1). */
  anchorPrefix: string;
  /** Contenido extra al final de cada lección/etapa (p. ej., su comprobación). */
  unitFooter?: (index: number) => React.ReactNode;
}) {
  const target = `${anchorPrefix}-material`;
  const subtopicCount = units.reduce((n, u) => n + (u.subtopics?.length ?? 0), 0);

  return (
    <section id={target} className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-navy">Material del curso</h2>
        <ExpandAll target={target} />
      </div>
      <p className="mb-5 mt-1 text-sm text-slate-500">
        Despliega cada bloque para leerlo. Las lecciones se ramifican en subtemas
        para que puedas especializarte en lo que más te interese.
      </p>

      <div className="space-y-3">
        {perspectives.length > 0 && (
          <Collapsible title="Cinco maneras de mirar esto" hint={`${perspectives.length} perspectivas`}>
            <PerspectivesSection perspectives={perspectives} bare />
          </Collapsible>
        )}

        <Collapsible title="Conceptos clave" hint={`${concepts.length} conceptos`}>
          <dl className="grid gap-4 sm:grid-cols-2">
            {concepts.map((c) => (
              <div key={c.term} className="rounded-xl border border-slate-200 p-4">
                <dt className="font-display text-sm font-semibold text-navy">{c.term}</dt>
                <dd className="mt-1 text-sm text-slate-600">{c.definition}</dd>
              </div>
            ))}
          </dl>
        </Collapsible>
      </div>

      <h3 className="mb-1 mt-10 font-display text-lg font-semibold text-navy">{unitsTitle}</h3>
      <p className="mb-4 text-sm text-slate-500">
        {unitsIntro}
        {subtopicCount > 0 && ` · ${subtopicCount} subtemas en total.`}
      </p>
      <div className="space-y-3">
        {units.map((u, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <Collapsible
              key={u.title}
              id={`${anchorPrefix}-${i + 1}`}
              title={u.title}
              index={n}
              hint={u.subtopics?.length ? `${u.subtopics.length} subtemas` : undefined}
              defaultOpen={i === 0}
            >
              {u.question && <GuidingQuestion text={u.question} />}
              <Paragraphs items={u.content} />
              <LessonParts unit={u} />
              {u.project && <ProjectBrief project={u.project} />}
              {unitFooter?.(i)}
              {u.subtopics && u.subtopics.length > 0 && (
                <div className="mt-6">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Profundiza
                  </p>
                  <SubtopicTree items={u.subtopics} prefix={String(i + 1)} />
                </div>
              )}
            </Collapsible>
          );
        })}
      </div>
    </section>
  );
}
