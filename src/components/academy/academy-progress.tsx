"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getMyAcademyProgress, type AcademyProgress } from "@/app/(dashboard)/_actions/progress";

// Una sola petición por carga de página, compartida por todas las tarjetas.
let request: Promise<AcademyProgress | null> | null = null;

/** Progreso del miembro con sesión iniciada; null mientras carga o sin sesión. */
export function useAcademyProgress() {
  const { status } = useSession();
  const [progress, setProgress] = useState<AcademyProgress | null>(null);

  useEffect(() => {
    if (status !== "authenticated") return;
    request ??= getMyAcademyProgress().catch(() => null);
    let alive = true;
    request.then((p) => alive && setProgress(p));
    return () => {
      alive = false;
    };
  }, [status]);

  return progress;
}

/** Distintivo de progreso sobre la tarjeta de un módulo o itinerario. */
export function CourseProgressBadge({ kind, slug }: { kind: "module" | "track"; slug: string }) {
  const progress = useAcademyProgress();
  if (!progress) return null;

  let label: string | null = null;
  let complete = false;
  if (kind === "module") {
    complete = progress.modules.includes(slug);
    if (complete) label = "Completado ✓";
  } else {
    const t = progress.tracks[slug];
    complete = !!t?.complete;
    if (complete) label = "Completado ✓";
    else if (t && t.done > 0) label = `${t.done}/${t.total} etapas`;
  }
  if (!label) return null;

  return (
    <span
      className={`absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold shadow-sm ${
        complete ? "bg-cyan-500 text-white" : "bg-white text-navy"
      }`}
    >
      {label}
    </span>
  );
}
