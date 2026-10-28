import type { LessonSection, TrackProject } from "@/lib/academy";

/** Pregunta guía con la que arranca cada lección. */
export function GuidingQuestion({ text }: { text: string }) {
  return (
    <p className="mb-5 rounded-xl border-l-4 border-amber bg-amber/10 px-4 py-3 text-[15px] font-medium text-navy">
      <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-amber-700">Pregunta guía</span>
      {text}
    </p>
  );
}

function Block({
  label,
  tone,
  children,
}: {
  label: string;
  tone: "blue" | "cyan" | "vermilion" | "violet";
  children: React.ReactNode;
}) {
  const tones = {
    blue: "border-blue/30 bg-blue/5 text-blue",
    cyan: "border-cyan-500/30 bg-cyan-50/70 text-cyan-700",
    vermilion: "border-vermilion/25 bg-vermilion/5 text-vermilion",
    violet: "border-violet/30 bg-violet/5 text-violet",
  } as const;
  return (
    <div className={`mt-6 rounded-xl border p-4 ${tones[tone]}`}>
      <p className="mb-2 font-mono text-[11px] uppercase tracking-wider">{label}</p>
      <div className="text-sm leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

/**
 * Las piezas de la plantilla didáctica que van tras la explicación: ejemplo
 * resuelto, práctica sobre la cadena real y errores frecuentes.
 */
export function LessonParts({ unit }: { unit: Pick<LessonSection, "example" | "practice" | "mistakes"> }) {
  return (
    <>
      {unit.example && (
        <Block label={`Ejemplo resuelto · ${unit.example.title}`} tone="blue">
          <ol className="list-decimal space-y-1.5 pl-5">
            {unit.example.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </Block>
      )}
      {unit.practice && unit.practice.length > 0 && (
        <Block label="En la cadena · práctica de 15 minutos" tone="cyan">
          <ol className="list-decimal space-y-1.5 pl-5">
            {unit.practice.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </Block>
      )}
      {unit.mistakes && unit.mistakes.length > 0 && (
        <Block label="Errores frecuentes" tone="vermilion">
          <ul className="space-y-1.5">
            {unit.mistakes.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden className="text-vermilion">✕</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
    </>
  );
}

/** Enunciado, entregable y rúbrica del proyecto final de un itinerario. */
export function ProjectBrief({ project }: { project: TrackProject }) {
  return (
    <Block label="Proyecto final" tone="violet">
      <p>{project.brief}</p>
      <p className="mt-3">
        <span className="font-medium text-navy">Entregable:</span> {project.deliverable}
      </p>
      <table className="mt-4 w-full text-left text-[13px]">
        <thead>
          <tr className="border-b border-violet/20 text-navy">
            <th className="py-1.5 pr-3 font-medium">Criterio</th>
            <th className="py-1.5 font-medium">Nivel excelente</th>
          </tr>
        </thead>
        <tbody>
          {project.rubric.map((r) => (
            <tr key={r.criterion} className="border-b border-violet/10 align-top">
              <td className="py-1.5 pr-3 font-medium text-navy">{r.criterion}</td>
              <td className="py-1.5">{r.excellent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Block>
  );
}
