/**
 * Fase pública de una charla de chapter según su día: «En proceso» hasta que
 * termina el día fijado y «Finalizada» después. Sin día, sigue en proceso.
 * Sin base de datos, para poder usarlo también en componentes de cliente.
 */
export type TalkPhase = "en-proceso" | "finalizada";

export const phaseLabel: Record<TalkPhase, string> = {
  "en-proceso": "En proceso",
  finalizada: "Finalizada",
};

const DAY = 24 * 60 * 60 * 1000;

export function talkPhase(scheduledAt: Date | string | null | undefined, now = new Date()): TalkPhase {
  if (!scheduledAt) return "en-proceso";
  const end = new Date(scheduledAt).getTime() + DAY;
  return now.getTime() >= end ? "finalizada" : "en-proceso";
}

/** "2026-11-20" → «20 de noviembre de 2026». */
export function formatTalkDay(scheduledAt: Date | string): string {
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(scheduledAt));
}

/** Fecha guardada → valor de un <input type="date">. */
export function toDayInput(scheduledAt: Date | string | null | undefined): string {
  return scheduledAt ? new Date(scheduledAt).toISOString().slice(0, 10) : "";
}

/** Valor de un <input type="date"> → fecha (medianoche UTC). "" → null; formato inválido → undefined. */
export function parseDay(value: string): Date | null | undefined {
  const v = value.trim();
  if (!v) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return undefined;
  const d = new Date(`${v}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

/** Enlace de la charla: solo http(s). "" → null; inválido → undefined. */
export function parseLink(value: string): string | null | undefined {
  const v = value.trim();
  if (!v) return null;
  try {
    const url = new URL(v);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString().slice(0, 500) : undefined;
  } catch {
    return undefined;
  }
}
