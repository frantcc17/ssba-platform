"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitQuiz } from "@/app/(dashboard)/_actions/progress";
import { toast } from "@/components/ui/toast";
// Solo el tipo: importar valores de lib/quizzes metería las respuestas en el bundle del navegador.
import type { PublicQuestion } from "@/lib/quizzes";

type Result = {
  correct: number;
  total: number;
  passed: boolean;
  solutions: { answer: number; explain: string }[] | null;
};

export function Quiz({
  slug,
  questions,
  passed,
  passRatio,
  variant = "module",
  points,
}: {
  slug: string;
  questions: PublicQuestion[];
  passed: boolean;
  passRatio: number;
  /** "stage": comprobación corta al final de una etapa de itinerario. */
  variant?: "module" | "stage";
  /** Puntos de Passport que suma aprobar (para el aviso de confirmación). */
  points?: number;
}) {
  const unit = variant === "module" ? "el módulo" : "la etapa";
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => questions.map(() => null),
  );
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  if (questions.length === 0) return null;

  const allAnswered = answers.every((a) => a !== null);
  const locked = pending || !!result;
  const needed = Math.ceil(passRatio * questions.length);

  function choose(qi: number, oi: number) {
    if (locked) return;
    setAnswers((prev) => prev.map((v, i) => (i === qi ? oi : v)));
  }

  function submit() {
    setError(null);
    start(async () => {
      const res = await submitQuiz(slug, answers as number[]);
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      if (!("passed" in res)) return;
      setResult(res);
      if (res.passed) {
        if (!passed) {
          toast(points ? `¡Aprobado! +${points} pts en tu Passport` : "¡Etapa superada!");
        }
        router.refresh();
      }
    });
  }

  function retry() {
    setAnswers(questions.map(() => null));
    setResult(null);
    setError(null);
  }

  return (
    <section className={variant === "module" ? "mt-12" : "mt-8 border-t border-slate-100 pt-6"}>
      <div className="flex items-center justify-between">
        <h2 className={variant === "module" ? "font-display text-xl font-semibold text-navy" : "font-display text-base font-semibold text-navy"}>
          {variant === "module" ? "Autoevaluación" : "Comprueba lo aprendido"}
        </h2>
        {passed && (
          <span className="font-mono text-xs text-cyan-600">✓ superada</span>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {variant === "module"
          ? `Acierta al menos ${needed} de ${questions.length} para completar el módulo y sumar sus puntos al Passport.`
          : `Acierta al menos ${needed} de ${questions.length} para marcar la etapa como completada.`}
      </p>

      <ol className="mt-6 space-y-6">
        {questions.map((question, qi) => {
          const chosen = answers[qi];
          const solution = result?.solutions?.[qi];
          return (
            <li key={qi} className="rounded-xl border border-slate-200 p-5">
              <p className="text-sm font-medium text-navy">
                {qi + 1}. {question.q}
              </p>
              <div className="mt-3 space-y-2">
                {question.options.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  let cls =
                    "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm transition";
                  if (solution) {
                    if (solution.answer === oi) cls += " border-cyan-500 bg-cyan-500/10 text-navy";
                    else if (isChosen) cls += " border-red-400 bg-red-50 text-navy";
                    else cls += " border-slate-200 text-slate-500";
                  } else {
                    cls += isChosen
                      ? " border-blue bg-blue/5 text-navy"
                      : " border-slate-200 text-slate-600 hover:border-slate-300";
                  }
                  return (
                    <label key={oi} className={cls}>
                      <input
                        type="radio"
                        name={`q-${slug}-${qi}`}
                        checked={isChosen}
                        onChange={() => choose(qi, oi)}
                        disabled={locked}
                        className="accent-blue"
                      />
                      {opt}
                    </label>
                  );
                })}
              </div>
              {solution && (
                <p className="mt-3 text-xs text-slate-500">
                  {chosen === solution.answer ? "Correcto. " : "Respuesta correcta arriba. "}
                  {solution.explain}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {!result ? (
          <button
            type="button"
            onClick={submit}
            disabled={!allAnswered || pending}
            className="inline-flex h-11 items-center rounded-lg bg-blue px-5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {pending ? "Corrigiendo…" : "Corregir"}
          </button>
        ) : (
          <>
            <span
              className={
                result.passed
                  ? "font-display text-lg font-semibold text-cyan-600"
                  : "font-display text-lg font-semibold text-red-500"
              }
            >
              {result.correct}/{result.total} · {result.passed ? "¡Aprobado!" : "No superado"}
            </span>
            {!result.passed && (
              <>
                <span className="text-sm text-slate-500">
                  Necesitas {needed}. Repasa {unit} y vuelve a intentarlo.
                </span>
                <button
                  type="button"
                  onClick={retry}
                  className="inline-flex h-11 items-center rounded-lg border border-slate-300 px-5 text-sm font-medium text-navy transition hover:bg-slate-50"
                >
                  Reintentar
                </button>
              </>
            )}
          </>
        )}
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
    </section>
  );
}
