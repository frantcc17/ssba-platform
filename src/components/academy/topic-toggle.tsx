"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleCompletion } from "@/app/(dashboard)/_actions/progress";
import { toast } from "@/components/ui/toast";

/**
 * Tik de control de un tema (módulo de Fundamentals o etapa de itinerario).
 * Persiste el estado y refresca el progreso del panel. Con `readOnly` solo
 * muestra el estado (los módulos se completan aprobando su autoevaluación).
 */
export function TopicToggle({
  kind,
  slug,
  title,
  detail,
  href,
  initialDone,
  readOnly = false,
}: {
  kind: "module" | "stage";
  slug: string;
  title: string;
  detail?: string;
  href?: string;
  initialDone: boolean;
  readOnly?: boolean;
}) {
  const [done, setDone] = useState(initialDone);
  const [pending, start] = useTransition();
  const router = useRouter();

  function toggle() {
    const next = !done;
    setDone(next);
    start(async () => {
      const res = await toggleCompletion(kind, slug, next);
      if ("error" in res) setDone(!next);
      else if (next) toast("¡Hecho! Etapa marcada como completada");
      router.refresh();
    });
  }

  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-200 px-4 py-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={
          readOnly
            ? `"${title}": ${done ? "completado" : "pendiente"}`
            : `Marcar "${title}" como completado`
        }
        onClick={readOnly ? undefined : toggle}
        disabled={pending || readOnly}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition ${
          done
            ? "border-cyan-500 bg-cyan-500 text-white"
            : `border-slate-300 bg-white ${readOnly ? "" : "hover:border-slate-400"}`
        } ${readOnly ? "cursor-default" : "disabled:opacity-60"}`}
      >
        {done && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        {href ? (
          <Link
            href={href}
            className={`text-sm font-medium ${done ? "text-slate-500 line-through" : "text-navy hover:text-blue"}`}
          >
            {title}
          </Link>
        ) : (
          <p
            className={`text-sm font-medium ${done ? "text-slate-500 line-through" : "text-navy"}`}
          >
            {title}
          </p>
        )}
        {detail && <p className="mt-0.5 text-xs text-slate-500">{detail}</p>}
      </div>
    </div>
  );
}
