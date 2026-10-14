"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { partnerTiers, partners, type Partner } from "@/lib/partners";

/**
 * Divisiones de partners con sus logos. Al pulsar un logo se abre una ficha
 * (diálogo nativo: Esc y clic fuera la cierran) con nombre, descripción y web.
 */
export function PartnersDirectory() {
  const [selected, setSelected] = useState<Partner | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  // Divisiones con partners primero; las vacías quedan como hueco disponible.
  const tiers = [...partnerTiers].sort(
    (a, b) =>
      Number(partners.some((p) => p.tier === b.id)) - Number(partners.some((p) => p.tier === a.id)),
  );

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tiers.map((t) => {
          const members = partners.filter((p) => p.tier === t.id);
          return (
            <div key={t.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-lg text-navy">{t.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
              {members.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {members.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setSelected(p)}
                      aria-haspopup="dialog"
                      aria-label={`Ver ficha de ${p.name}`}
                      className="group flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white p-3 transition hover:border-blue/40 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
                    >
                      {p.logo ? (
                        <Image
                          src={p.logo}
                          alt={p.name}
                          width={140}
                          height={56}
                          className="max-h-12 w-auto object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                        />
                      ) : (
                        <span className="text-center font-display text-xs font-semibold text-slate-500">
                          {p.name}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-slate-300 px-4 py-5 text-center text-xs text-slate-400">
                  Hueco disponible ·{" "}
                  <a href="/about/contact" className="text-blue hover:underline">
                    hazte partner
                  </a>
                </p>
              )}
            </div>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          // Clic en el fondo (fuera de la tarjeta) cierra la ficha.
          if (e.target === e.currentTarget) setSelected(null);
        }}
        aria-labelledby="partner-name"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-600">
                {partnerTiers.find((t) => t.id === selected.tier)?.title}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                className="-m-1 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-navy"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="mt-4 flex h-28 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-4">
              {selected.logo ? (
                <Image
                  src={selected.logo}
                  alt=""
                  width={240}
                  height={96}
                  className="max-h-20 w-auto object-contain"
                />
              ) : (
                <span className="font-display text-lg font-semibold text-navy">{selected.name}</span>
              )}
            </div>
            <h3 id="partner-name" className="mt-5 font-display text-xl font-semibold text-navy">
              {selected.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{selected.description}</p>
            {selected.url && (
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                Visitar web
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
