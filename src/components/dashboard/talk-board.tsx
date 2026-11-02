"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { proposeTalk, joinTalk, leaveTalk } from "@/app/(dashboard)/_actions/chapter-talks";
import type { Talk } from "@/lib/chapter-talks";
import { MIN_ATTENDEES } from "@/lib/chapter-talks";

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
  const [university, setUniversity] = useState(defaultUniversity ?? universities[0] ?? "");
  const [title, setTitle] = useState("");
  const [speakers, setSpeakers] = useState("");
  const [subjects, setSubjects] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await proposeTalk({ university, title, speakers, subjects, description });
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      setTitle("");
      setSpeakers("");
      setSubjects("");
      setDescription("");
      setOpen(false);
      router.refresh();
    });
  }

  function join(talkId: string) {
    setError(null);
    start(async () => {
      const res = await joinTalk(talkId);
      if ("error" in res && res.error) setError(res.error);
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
        <h2 className="font-display text-lg font-semibold text-navy">
          Charlas propuestas
        </h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          {open ? "Cancelar" : "Proponer charla"}
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Cualquier miembro puede proponer una charla para su universidad. En
        cuanto llega a {MIN_ATTENDEES} apuntados, se confirma automáticamente
        y el chapter la organiza.
      </p>

      {open && (
        <form
          onSubmit={submit}
          className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-5"
        >
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Universidad
            </label>
            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {universities.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Tema
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={100}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Ej. Introducción a DeFi y stablecoins"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Ponentes propuestos
            </label>
            <input
              value={speakers}
              onChange={(e) => setSpeakers(e.target.value)}
              required
              maxLength={200}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Nombres o perfiles que os gustaría invitar"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Materias / temas de interés
            </label>
            <input
              value={subjects}
              onChange={(e) => setSubjects(e.target.value)}
              required
              maxLength={150}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Ej. DeFi, regulación, smart contracts"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              maxLength={400}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Por qué esta charla y qué os gustaría que cubriera"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {pending ? "Enviando…" : "Proponer charla"}
          </button>
        </form>
      )}

      {!open && error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {talks.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8">
          <p className="text-sm text-slate-500">
            Todavía no hay ninguna charla propuesta. Sé el primero.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {talks.map((t) => {
            const isIn = t.interested.some((u) => u.id === currentUserId);
            const count = t.interested.length;
            const pct = Math.min(100, Math.round((count / t.minAttendees) * 100));
            return (
              <article
                key={t.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                    {t.university}
                  </span>
                  {t.status === "accepted" ? (
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] uppercase text-emerald-700">
                      Confirmada ✓
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-500">
                      Propuesta
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-base text-navy">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{t.description}</p>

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

                <div className="mt-4">
                  {isIn ? (
                    <button
                      type="button"
                      onClick={() => leave(t.id)}
                      disabled={pending}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 transition hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                    >
                      Quitarme
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => join(t.id)}
                      disabled={pending}
                      className="rounded-lg bg-blue px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                    >
                      Apuntarme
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
