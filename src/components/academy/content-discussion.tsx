"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { postComment, deleteComment } from "@/app/(dashboard)/_actions/content-comments";
import type { ContentComment, ContentKind } from "@/lib/content-comments";

function initials(name?: string | null) {
  const source = name?.trim() || "?";
  return source
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function timeAgo(date: Date) {
  const mins = Math.round((Date.now() - date.getTime()) / 60_000);
  if (mins < 1) return "ahora";
  if (mins < 60) return `hace ${mins} min`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `hace ${hours} h`;
  return `hace ${Math.round(hours / 24)} d`;
}

/**
 * Dudas y feedback sobre un módulo/itinerario: a la vez canal de ayuda entre
 * miembros (en lugar de dejar a cada uno solo frente al contenido) y de
 * aviso cuando algo está mal o desactualizado.
 */
export function ContentDiscussion({
  kind,
  slug,
  comments,
  currentUserId,
}: {
  kind: ContentKind;
  slug: string;
  comments: ContentComment[];
  currentUserId: string | null;
}) {
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await postComment(kind, slug, body);
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      setBody("");
      router.refresh();
    });
  }

  function remove(id: string) {
    start(async () => {
      await deleteComment(id, kind, slug);
      router.refresh();
    });
  }

  return (
    <section className="mt-12">
      <h2 className="mb-1 font-display text-xl font-semibold text-navy">
        Dudas y feedback
      </h2>
      <p className="mb-5 text-sm text-slate-500">
        ¿Algo no te queda claro, o has visto un error o un dato desactualizado?
        Pregúntalo aquí — otros miembros o mentores pueden responder.
      </p>

      {comments.length > 0 && (
        <div className="mb-6 space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-[10px] text-slate-500">
                {c.author.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- data: URL
                  <img src={c.author.avatarUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  initials(c.author.nickname ?? c.author.name)
                )}
              </span>
              <div className="min-w-0 flex-1 rounded-xl border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-navy">
                    {c.author.nickname ? `@${c.author.nickname}` : c.author.name ?? "Miembro SSBA"}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {timeAgo(new Date(c.createdAt))}
                  </span>
                </div>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{c.body}</p>
                {c.author.id === currentUserId && (
                  <button
                    type="button"
                    onClick={() => remove(c.id)}
                    disabled={pending}
                    className="mt-1 text-xs text-slate-400 hover:text-red-600 disabled:opacity-60"
                  >
                    Borrar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {currentUserId ? (
        <form onSubmit={submit} className="space-y-2">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={1000}
            rows={3}
            placeholder="Escribe tu duda o tu feedback sobre este contenido…"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={pending || !body.trim()}
            className="rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {pending ? "Enviando…" : "Enviar"}
          </button>
        </form>
      ) : (
        <p className="text-sm text-slate-500">Inicia sesión para participar.</p>
      )}
    </section>
  );
}
