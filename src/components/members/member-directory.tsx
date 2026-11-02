"use client";

import { useEffect, useRef, useState } from "react";
import type { MemberProfile } from "@/lib/members";

function initials(name: string) {
  return (name.trim() || "?")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const displayName = (m: MemberProfile) => m.name ?? (m.nickname ? `@${m.nickname}` : "Miembro SSBA");

const skillsOf = (m: MemberProfile) =>
  (m.skills ?? "").split(",").map((s) => s.trim()).filter(Boolean);

function Avatar({ m, size }: { m: MemberProfile; size: "sm" | "lg" }) {
  const cls = size === "lg" ? "h-24 w-24 text-2xl" : "h-12 w-12 text-sm";
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-slate-500 ${cls}`}>
      {m.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- data: URL
        <img src={m.avatarUrl} alt="" className="h-full w-full object-cover" />
      ) : (
        initials(displayName(m))
      )}
    </span>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-500">
      {children}
    </span>
  );
}

/** Ficha completa del miembro, en una ventana (diálogo nativo: Esc y clic fuera cierran). */
function ProfileDialog({ m, onClose }: { m: MemberProfile | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (m && !d.open) d.showModal();
    if (!m && d.open) d.close();
  }, [m]);

  const links = m
    ? ([
        ["GitHub", m.githubUrl],
        ["LinkedIn", m.linkedinUrl],
        ["Portfolio / web", m.portfolioUrl],
      ].filter((l) => !!l[1]) as [string, string][])
    : [];

  const facts = m
    ? ([
        ["Universidad", m.university],
        ["Carrera", m.career],
        ["Año de graduación", m.gradYear?.toString() ?? null],
        ["Ciudad", m.city],
      ].filter((f) => !!f[1]) as [string, string][])
    : [];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // Clic en el fondo (fuera de la tarjeta) cierra.
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="member-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      {m && (
        <div className="max-h-[85vh] overflow-y-auto">
          <div className="grain relative bg-navy px-6 pb-6 pt-8 text-white">
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
            <div className="flex items-center gap-5">
              <Avatar m={m} size="lg" />
              <div className="min-w-0">
                <h2 id="member-dialog-title" className="font-display text-2xl font-semibold">
                  {displayName(m)}
                </h2>
                {m.nickname && m.name && <p className="font-mono text-sm text-slate-300">@{m.nickname}</p>}
                {m.isAlumni && (
                  <span className="mt-2 inline-block rounded-full bg-amber px-2 py-0.5 font-mono text-[11px] uppercase text-navy">
                    Alumni
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6">
            {facts.length > 0 && (
              <dl className="grid grid-cols-2 gap-4">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{k}</dt>
                    <dd className="mt-0.5 text-sm text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {m.bio && (
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Sobre mí</h3>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-700">{m.bio}</p>
              </div>
            )}

            {skillsOf(m).length > 0 && (
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Intereses y skills</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {skillsOf(m).map((s) => <Tag key={s}>{s}</Tag>)}
                </div>
              </div>
            )}

            {m.isAlumni && m.alumniHelp && (
              <div className="rounded-xl bg-amber/10 p-4">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Puede ayudar con</h3>
                <p className="mt-1 text-sm text-navy">{m.alumniHelp}</p>
              </div>
            )}

            {links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {links.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-navy transition hover:border-blue hover:text-blue"
                  >
                    {label} →
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * Rejilla de perfiles. Cada tarjeta muestra un resumen; al pulsarla se abre
 * la ficha completa con todos los datos que el miembro ha decidido mostrar.
 */
export function MemberDirectory({ members }: { members: MemberProfile[] }) {
  const [open, setOpen] = useState<MemberProfile | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {members.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setOpen(m)}
            className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-blue hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
          >
            <Avatar m={m} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline gap-2">
                <span className="font-display text-base text-navy group-hover:text-blue">{displayName(m)}</span>
                {m.isAlumni && (
                  <span className="rounded-full bg-amber/20 px-2 py-0.5 font-mono text-[11px] uppercase text-navy">
                    Alumni
                  </span>
                )}
              </span>
              <span className="block truncate text-xs text-slate-500">
                {[m.career, m.university].filter(Boolean).join(" · ") || "—"}
              </span>
              {m.bio && <span className="mt-2 line-clamp-2 block text-sm text-slate-600">{m.bio}</span>}
              {skillsOf(m).length > 0 && (
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {skillsOf(m).slice(0, 4).map((s) => <Tag key={s}>{s}</Tag>)}
                </span>
              )}
              <span className="mt-3 block font-mono text-xs text-blue">Ver perfil completo →</span>
            </span>
          </button>
        ))}
      </div>
      <ProfileDialog m={open} onClose={() => setOpen(null)} />
    </>
  );
}
