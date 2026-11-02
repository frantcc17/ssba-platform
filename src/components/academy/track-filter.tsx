"use client";

import { useState } from "react";
import { studentProfiles, type StudentProfileKey } from "@/lib/academy-profiles";

/**
 * Rejilla de itinerarios con el filtro «Soy de…»: al elegir un perfil muestra
 * solo los itinerarios recomendados para esa formación, en orden de encaje.
 */
export function TrackFilter({ items }: { items: { slug: string; card: React.ReactNode }[] }) {
  const [profile, setProfile] = useState<StudentProfileKey | null>(null);
  const selected = studentProfiles.find((p) => p.key === profile);
  const shown = selected
    ? selected.tracks
        .map((slug) => items.find((i) => i.slug === slug))
        .filter((i): i is (typeof items)[number] => !!i)
    : items;

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition ${
      active ? "border-navy bg-navy text-white" : "border-slate-300 text-slate-600 hover:border-navy hover:text-navy"
    }`;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por formación">
        <span className="mr-1 text-sm text-slate-500">Soy de…</span>
        {studentProfiles.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={profile === p.key}
            onClick={() => setProfile(profile === p.key ? null : p.key)}
            className={chip(profile === p.key)}
          >
            {p.label}
          </button>
        ))}
        {selected && (
          <button type="button" onClick={() => setProfile(null)} className="min-h-11 px-2 text-sm text-blue">
            Ver todos
          </button>
        )}
      </div>
      {selected && (
        <p className="mb-4 text-sm text-slate-600">
          Para <strong className="font-medium text-navy">{selected.label}</strong> te recomendamos
          empezar por el primero.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <div key={i.slug} className="flex">
            {i.card}
          </div>
        ))}
      </div>
    </>
  );
}
