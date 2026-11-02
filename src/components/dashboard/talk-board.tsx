"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { proposeTalk, joinTalk, leaveTalk, updateTalk } from "@/app/(dashboard)/_actions/chapter-talks";
import { toast } from "@/components/ui/toast";
import type { Talk } from "@/lib/chapter-talks";
import { MIN_ATTENDEES } from "@/lib/chapter-talks";
import { formatTalkDay, phaseLabel, talkPhase, toDayInput } from "@/lib/talk-phase";

type FormValues = {
  university: string;
  title: string;
  speakers: string;
  subjects: string;
  description: string;
  day: string;
  link: string;
};

const field = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm";
const labelCls = "text-xs font-mono uppercase tracking-wider text-slate-500";

/** Formulario de una charla: sirve para proponerla y para editarla. */
function TalkForm({
  initial,
  universities,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: FormValues;
  universities: string[];
  submitLabel: string;
  onSubmit: (v: FormValues) => Promise<string | null>;
  onCancel?: () => void;
}) {
  const [v, setV] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const set = (k: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((prev) => ({ ...prev, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => setError(await onSubmit(v)));
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div>
        <label className={labelCls}>Universidad</label>
        <select value={v.university} onChange={set("university")} className={field}>
          {universities.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>Tema</label>
        <input value={v.title} onChange={set("title")} required maxLength={100} className={field} placeholder="Ej. Introducción a DeFi y stablecoins" />
      </div>

      <div>
        <label className={labelCls}>Ponentes propuestos</label>
        <input value={v.speakers} onChange={set("speakers")} required maxLength={200} className={field} placeholder="Nombres o perfiles que os gustaría invitar" />
      </div>

      <div>
        <label className={labelCls}>Materias / temas de interés</label>
        <input value={v.subjects} onChange={set("subjects")} required maxLength={150} className={field} placeholder="Ej. DeFi, regulación, smart contracts" />
      </div>

      <div>
        <label className={labelCls}>Descripción</label>
        <textarea value={v.description} onChange={set("description")} required maxLength={400} rows={3} className={field} placeholder="Por qué esta charla y qué os gustaría que cubriera" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Día de la charla</label>
          <input type="date" value={v.day} onChange={set("day")} className={field} />
          <p className="mt-1 text-xs text-slate-500">Opcional. Pasado ese día se mostrará como finalizada.</p>
        </div>
        <div>
          <label className={labelCls}>Enlace de la charla</label>
          <input type="url" value={v.link} onChange={set("link")} maxLength={500} className={field} placeholder="https://… (inscripción, directo o grabación)" />
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Guardando…" : submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export function TalkBoard({
  talks,
  currentUserId,
  universities,
  defaultUniversity,
}: {
  talks: Talk[];
  currentUserId: string;
  universities: string[];
  defaultUniversity?: string;
}) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  const empty: FormValues = {
    university: defaultUniversity ?? universities[0] ?? "",
    title: "",
    speakers: "",
    subjects: "",
    description: "",
    day: "",
    link: "",
  };

  async function create(v: FormValues) {
    const res = await proposeTalk(v);
    if ("error" in res && res.error) return res.error;
    toast("¡Charla propuesta!");
    setOpen(false);
    router.refresh();
    return null;
  }

  async function save(talkId: string, v: FormValues) {
    const res = await updateTalk(talkId, v);
    if ("error" in res && res.error) return res.error;
    toast("Cambios guardados");
    setEditing(null);
    router.refresh();
    return null;
  }

  function join(talkId: string) {
    setError(null);
    start(async () => {
      const res = await joinTalk(talkId);
      if ("error" in res && res.error) setError(res.error);
      else toast("¡Te has apuntado a la charla!");
      router.refresh();
    });
  }

  function leave(talkId: string) {
    setError(null);
    start(async () => {
      await leaveTalk(talkId);
      router.refresh();
    });
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-navy">Charlas propuestas</h2>
        <button
          type="button"
          onClick={() => setOpen((x) => !x)}
          className="min-h-11 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          {open ? "Cancelar" : "Proponer charla"}
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Cualquier miembro puede proponer una charla para su universidad. En cuanto llega a {MIN_ATTENDEES} apuntados,
        se confirma automáticamente y el chapter la organiza. Quien la propone puede editarla, fijar el día y añadir el
        enlace.
      </p>

      {open && (
        <div className="mt-4">
          <TalkForm initial={empty} universities={universities} submitLabel="Proponer charla" onSubmit={create} />
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {talks.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8">
          <p className="text-sm text-slate-500">Todavía no hay ninguna charla propuesta. Sé el primero.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {talks.map((t) => {
            const isIn = t.interested.some((u) => u.id === currentUserId);
            const isOwner = t.creator.id === currentUserId;
            const count = t.interested.length;
            const pct = Math.min(100, Math.round((count / t.minAttendees) * 100));
            const phase = talkPhase(t.scheduledAt);

            if (editing === t.id) {
              return (
                <div key={t.id} className="sm:col-span-2">
                  <TalkForm
                    initial={{
                      university: t.university,
                      title: t.title,
                      speakers: t.speakers,
                      subjects: t.subjects,
                      description: t.description,
                      day: toDayInput(t.scheduledAt),
                      link: t.link ?? "",
                    }}
                    universities={universities.includes(t.university) ? universities : [t.university, ...universities]}
                    submitLabel="Guardar cambios"
                    onSubmit={(v) => save(t.id, v)}
                    onCancel={() => setEditing(null)}
                  />
                </div>
              );
            }

            return (
              <article key={t.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">{t.university}</span>
                  <div className="flex flex-wrap gap-1.5">
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] uppercase ${
                        phase === "finalizada" ? "bg-slate-100 text-slate-500" : "bg-blue/10 text-blue"
                      }`}
                    >
                      {phaseLabel[phase]}
                    </span>
                    {t.status === "accepted" ? (
                      <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[11px] uppercase text-emerald-700">
                        Confirmada ✓
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[11px] uppercase text-slate-500">
                        Propuesta
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-2 font-display text-base text-navy">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.description}</p>

                {t.scheduledAt && (
                  <p className="mt-3 text-sm font-medium text-navy">📅 {formatTalkDay(t.scheduledAt)}</p>
                )}
                {t.link && (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block break-all text-sm text-blue hover:underline"
                  >
                    {phase === "finalizada" ? "Ver la charla" : "Enlace de la charla"} ↗
                  </a>
                )}

                <p className="mt-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-600">Ponentes:</span> {t.speakers}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-600">Materias:</span> {t.subjects}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Apuntados</span>
                    <span>
                      {count}/{t.minAttendees}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${t.status === "accepted" ? "bg-emerald-500" : "bg-blue"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {isIn ? (
                    <button
                      type="button"
                      onClick={() => leave(t.id)}
                      disabled={pending}
                      className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                    >
                      Quitarme
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => join(t.id)}
                      disabled={pending}
                      className="min-h-11 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                    >
                      Apuntarme
                    </button>
                  )}
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => setEditing(t.id)}
                      className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-navy transition hover:bg-slate-50"
                    >
                      Editar
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
