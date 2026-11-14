import Link from "next/link";
import type { PublicGroup } from "@/lib/groups";

/**
 * Grupo de trabajo en las páginas públicas (Labs, divisiones de Research):
 * sin nombres de miembros, solo el proyecto y las plazas libres. «Unirme»
 * lleva al panel (si no hay sesión, el middleware manda a iniciar sesión).
 */
export function PublicGroupCard({
  group,
  joinHref,
  tag,
}: {
  group: PublicGroup;
  joinHref: string;
  /** Etiqueta opcional (ecosistema o división) cuando se mezclan categorías. */
  tag?: string;
}) {
  const free = group.capacity - group.memberCount;
  const full = free <= 0;
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[11px] uppercase ${
            full ? "bg-slate-100 text-slate-500" : "bg-cyan-500 text-white"
          }`}
        >
          {full ? "Equipo completo" : free === 1 ? "Queda 1 plaza" : `Quedan ${free} plazas`}
        </span>
        {tag && <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">{tag}</span>}
      </div>
      <h3 className="mt-3 font-display text-lg text-navy">{group.title}</h3>
      <p className="mt-1 flex-1 text-sm text-slate-600">{group.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="font-mono text-xs text-slate-500" aria-label={`${group.memberCount} de ${group.capacity} personas`}>
          {group.memberCount}/{group.capacity} personas
        </span>
        {!full && (
          <Link href={joinHref} className="text-sm font-medium text-blue hover:underline">
            Unirme →
          </Link>
        )}
      </div>
    </article>
  );
}
