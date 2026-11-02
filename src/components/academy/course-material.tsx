import type { LessonSection, ModuleConcept, Perspective, TrackProject } from "@/lib/academy";
import { Collapsible, Paragraphs, SubtopicTree } from "@/components/academy/collapsible";
import { ExpandAll } from "@/components/academy/expand-all";
import { PerspectivesSection } from "@/components/academy/perspectives-section";
import { GuidingQuestion, LessonParts, ProjectBrief } from "@/components/academy/lesson-parts";
import { LessonIndex } from "@/components/academy/lesson-index";
import { LessonEnd } from "@/components/academy/lesson-end";
import { formatMinutes, readingMinutes } from "@/lib/reading-time";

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
  storageKey,
  unitFooter,
}: {
  perspectives: Perspective[];
  concepts: ModuleConcept[];
  units: Unit[];
  unitsTitle: string;
  unitsIntro: string;
  /** Prefijo de los anclajes de cada lección/etapa ("leccion" → #leccion-1). */
  anchorPrefix: string;
  /** Clave con la que se guardan en el navegador las lecciones leídas. */
  storageKey: string;
  /** Contenido extra al final de cada lección/etapa (p. ej., su comprobación). */
  unitFooter?: (index: number) => React.ReactNode;
}) {
  const target = `${anchorPrefix}-material`;
  const subtopicCount = units.reduce((n, u) => n + (u.subtopics?.length ?? 0), 0);
  const minutes = units.map((u) => readingMinutes(u));
  const unitName = anchorPrefix === "etapa" ? "etapa" : "lección";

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

      <div
        id={`${anchorPrefix}-unidades`}
        className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-start lg:gap-8"
      >
        <div className="min-w-0">
          <h3 className="mb-1 font-display text-lg font-semibold text-navy">{unitsTitle}</h3>
          <p className="mb-4 text-sm text-slate-500">
            {unitsIntro}
            {subtopicCount > 0 && ` · ${subtopicCount} subtemas en total`}
            {` · ${formatMinutes(minutes.reduce((a, b) => a + b, 0))} de lectura.`}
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
              hint={[formatMinutes(minutes[i]), u.subtopics?.length ? `${u.subtopics.length} subtemas` : ""]
                .filter(Boolean)
                .join(" · ")}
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
              <LessonEnd
                storageKey={storageKey}
                anchorPrefix={anchorPrefix}
                index={i}
                nextTitle={units[i + 1]?.title}
                unitName={unitName}
              />
            </Collapsible>
          );
        })}
          </div>
        </div>
        <LessonIndex
          storageKey={storageKey}
          anchorPrefix={anchorPrefix}
          units={units.map((u, i) => ({ title: u.title, minutes: minutes[i] }))}
          label={unitName === "etapa" ? "Etapas" : "Lecciones"}
        />
      </div>
    </section>
  );
}
