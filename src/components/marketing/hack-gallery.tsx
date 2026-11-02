"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { hackathonGallery, type HackathonEntry } from "@/lib/hack-gallery";
import { toYoutubeEmbedUrl } from "@/lib/youtube";

/** Embed si es de YouTube; null si es otra plataforma (se enlaza en vez de incrustar). */
function youtubeEmbedUrl(url: string): string | null {
  const embed = toYoutubeEmbedUrl(url);
  return embed.includes("youtube.com/embed/") ? embed : null;
}

function ResultBadge({ won }: { won: boolean | null }) {
  if (won === null) {
    return (
      <span className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[11px] uppercase text-slate-500">
        Sin resultado
      </span>
    );
  }
  return won ? (
    <span className="rounded-full bg-amber/20 px-2 py-0.5 font-mono text-[11px] uppercase text-navy">
      🏆 Ganadores
    </span>
  ) : (
    <span className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[11px] uppercase text-slate-500">
      No ganaron
    </span>
  );
}

function HackModal({ entry, onClose }: { entry: HackathonEntry; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const embed = entry.videoUrl ? youtubeEmbedUrl(entry.videoUrl) : null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl text-navy">{entry.name}</h3>
            <p className="mt-1 font-mono text-xs text-slate-500">
              {entry.date}
              {entry.location ? ` · ${entry.location}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="shrink-0 text-slate-500 hover:text-navy"
          >
            ✕
          </button>
        </div>

        <div className="mt-3">
          <ResultBadge won={entry.won} />
          {entry.result && <span className="ml-2 text-sm text-slate-600">{entry.result}</span>}
        </div>

        {entry.description && (
          <p className="mt-4 text-sm text-slate-600">{entry.description}</p>
        )}

        {/* Vídeo demo */}
        {embed ? (
          <div className="mt-5 aspect-video w-full overflow-hidden rounded-xl">
            <iframe
              src={embed}
              title={`Demo de ${entry.name}`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : entry.videoUrl ? (
          <a
            href={entry.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block text-sm text-blue"
          >
            Ver vídeo demo →
          </a>
        ) : null}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Colaboradores
            </p>
            <p className="mt-1 text-sm text-slate-700">
              {entry.collaborators.length > 0 ? entry.collaborators.join(", ") : "—"}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Código
            </p>
            {entry.githubUrl ? (
              <a
                href={entry.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-blue"
              >
                Ver en GitHub →
              </a>
            ) : (
              <p className="mt-1 text-sm text-slate-500">—</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HackGallery() {
  const [open, setOpen] = useState<HackathonEntry | null>(null);

  if (hackathonGallery.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">
          Todavía no hay hackathons publicados en la galería.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {hackathonGallery.map((h) => (
          <button
            key={h.slug}
            type="button"
            onClick={() => setOpen(h)}
            className="group overflow-hidden rounded-xl border border-slate-200 text-left transition hover:border-blue"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-navy to-navy-2">
              {h.image && (
                <Image src={h.image} alt={h.name} fill className="object-cover" />
              )}
              {h.won && (
                <span className="absolute right-2 top-2 rounded-full bg-amber/90 px-2 py-0.5 font-mono text-[11px] uppercase text-navy">
                  🏆
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-display text-base text-navy group-hover:text-blue">
                {h.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-500">{h.date}</p>
            </div>
          </button>
        ))}
      </div>

      {open && <HackModal entry={open} onClose={() => setOpen(null)} />}
    </>
  );
}
