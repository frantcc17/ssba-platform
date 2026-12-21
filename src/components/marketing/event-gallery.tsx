"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  formatAlbumDate,
  galleryAlbums,
  galleryKindLabel,
  type GalleryAlbum,
  type GalleryParty,
  type GalleryKind,
} from "@/lib/gallery";
import { INSTAGRAM_URL } from "@/lib/home-content";

type Filter = "todos" | GalleryKind;

const filters: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "organizado", label: "Organizados por SSBA" },
  { value: "asistido", label: "Eventos a los que asistimos" },
];

function KindBadge({ kind }: { kind: GalleryKind }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
        kind === "organizado"
          ? "bg-vermilion text-white"
          : "bg-slate-100 text-navy"
      }`}
    >
      {galleryKindLabel[kind]}
    </span>
  );
}

/** Nombre con enlace (externo en pestaña nueva) o solo el nombre si no hay web. */
function PartyLink({ party }: { party: GalleryParty }) {
  const label = (
    <>
      {party.name}
      {party.role && <span className="text-slate-400"> · {party.role}</span>}
    </>
  );
  if (!party.url) return <span className="text-slate-700">{label}</span>;
  const external = /^https?:/.test(party.url);
  return (
    <a
      href={party.url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-blue underline-offset-4 hover:underline"
    >
      {label}
    </a>
  );
}

/** Web del evento, organizadores y colaboradores (solo lo que esté rellenado). */
function AlbumCredits({ album }: { album: GalleryAlbum }) {
  const rows = [
    { label: "Organiza", parties: album.organizers },
    { label: "Colaboran", parties: album.collaborators },
  ].filter((r) => r.parties.length > 0);
  if (!album.url && rows.length === 0) return null;
  const external = album.url && /^https?:/.test(album.url);
  return (
    <dl className="mt-4 grid max-w-3xl gap-x-8 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
      {rows.map((r) => (
        <div key={r.label} className="contents">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400 sm:pt-0.5">
            {r.label}
          </dt>
          <dd className="flex flex-wrap gap-x-3 gap-y-1">
            {r.parties.map((p, i) => (
              <span key={p.name}>
                <PartyLink party={p} />
                {i < r.parties.length - 1 && (
                  <span aria-hidden className="ml-3 text-slate-300">
                    ·
                  </span>
                )}
              </span>
            ))}
          </dd>
        </div>
      ))}
      {album.url && (
        <div className="contents">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400 sm:pt-0.5">
            Evento
          </dt>
          <dd>
            <a
              href={album.url}
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group inline-flex items-center gap-1 font-medium text-blue"
            >
              {external ? "Web oficial del evento" : "Ver el chapter"}
              <span aria-hidden className="arrow-nudge">
                →
              </span>
            </a>
          </dd>
        </div>
      )}
    </dl>
  );
}

/** Visor a pantalla completa: flechas, teclado (← → Esc) y contador. */
function Lightbox({
  album,
  start,
  onClose,
}: {
  album: GalleryAlbum;
  start: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const total = album.photos.length;
  const prev = useCallback(() => setI((n) => (n - 1 + total) % total), [total]);
  const next = useCallback(() => setI((n) => (n + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, prev, next]);

  const photo = album.photos[i];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos de ${album.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-navy/95"
      onClick={onClose}
    >
      <div className="flex items-start justify-between gap-4 p-4 text-white sm:p-6">
        <div>
          <p className="font-display text-lg">{album.title}</p>
          <p className="font-mono text-xs text-slate-300">
            {formatAlbumDate(album.date, album.endDate)} · {album.place} ·{" "}
            {i + 1}/{total}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10"
        >
          ✕
        </button>
      </div>

      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="object-contain"
          priority
        />
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            >
              ›
            </button>
          </>
        )}
      </div>

      <p className="p-4 text-center text-sm text-slate-300 sm:p-6">
        {photo.alt}
      </p>
    </div>
  );
}

export function EventGallery() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [open, setOpen] = useState<{
    album: GalleryAlbum;
    start: number;
  } | null>(null);

  const shown =
    filter === "todos"
      ? galleryAlbums
      : galleryAlbums.filter((a) => a.kind === filter);

  return (
    <>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar eventos"
      >
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            aria-pressed={filter === f.value}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              filter === f.value
                ? "border-navy bg-navy text-white"
                : "border-slate-200 text-slate-600 hover:border-navy hover:text-navy"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="mt-10 text-sm text-slate-500">
          Todavía no hay eventos en esta categoría.
        </p>
      ) : (
        <div className="mt-8 space-y-14">
          {shown.map((album) => (
            <section key={album.slug} aria-labelledby={`album-${album.slug}`}>
              <div className="flex flex-wrap items-center gap-3">
                <h2
                  id={`album-${album.slug}`}
                  className="font-display text-2xl font-semibold text-navy"
                >
                  {album.title}
                </h2>
                <KindBadge kind={album.kind} />
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-400">
                {formatAlbumDate(album.date, album.endDate)} · {album.place}{" "}
                {album.photos.length > 0 &&
                  ` · ${album.photos.length} ${album.photos.length === 1 ? "foto" : "fotos"}`}
              </p>
              <p className="mt-3 max-w-2xl text-slate-600">
                {album.description}
              </p>
              <AlbumCredits album={album} />

              {album.photos.length === 0 ? (
                <div className="mt-5 flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
                  <p className="font-display text-navy">Fotos próximamente</p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue underline-offset-4 hover:underline"
                  >
                    Mientras tanto, en @ssba.blockchain →
                  </a>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {album.photos.map((photo, i) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setOpen({ album, start: i })}
                      aria-label={`Ampliar: ${photo.alt}`}
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}

      {open && (
        <Lightbox
          album={open.album}
          start={open.start}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
