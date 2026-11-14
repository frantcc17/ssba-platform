"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createGroup, joinGroup, leaveGroup } from "@/app/(dashboard)/_actions/groups";
import { toast } from "@/components/ui/toast";
import type { Group, GroupKind } from "@/lib/groups";
import { MAX_GROUP_SIZE } from "@/lib/groups";

function initials(name?: string | null) {
  const source = name?.trim() || "?";
  return source
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function GroupBoard({
  kind,
  groups,
  currentUserId,
  categoryLabel,
  categoryOptions,
  categoryPlaceholder,
}: {
  kind: GroupKind;
  groups: Group[];
  currentUserId: string;
  /** Etiqueta del campo de categoría/tema en el formulario (ej. "Reto" o "División"). */
  categoryLabel: string;
  /** Si se pasa, el campo de categoría es un <select> con estas opciones (ecosistemas de Labs, divisiones). */
  categoryOptions?: { slug: string; title: string; logo?: string }[];
  categoryPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categoryOptions?.[0]?.slug ?? "");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const res = await createGroup(kind, { title, description, category });
      if ("error" in res && res.error) {
        setError(res.error);
        return;
      }
      setTitle("");
      setDescription("");
      setCategory(categoryOptions?.[0]?.slug ?? "");
      setOpen(false);
      toast("¡Grupo creado!");
      router.refresh();
    });
  }

  function join(groupId: string) {
    setError(null);
    start(async () => {
      const res = await joinGroup(kind, groupId);
      if ("error" in res && res.error) setError(res.error);
      else toast("¡Te has unido al grupo!");
      router.refresh();
    });
  }

  function leave(groupId: string) {
    setError(null);
    start(async () => {
      await leaveGroup(kind, groupId);
      router.refresh();
    });
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-navy">
          Grupos de trabajo
        </h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="min-h-11 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          {open ? "Cancelar" : "Proponer grupo"}
        </button>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Cualquier miembro puede crear un grupo o unirse a uno existente. Máximo{" "}
        {MAX_GROUP_SIZE} personas por grupo.
      </p>

      {open && (
        <form
          onSubmit={submit}
          className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-5"
        >
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Título
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={80}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="Ej. Bot de alertas on-chain"
            />
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
              {categoryLabel}
            </label>
            {categoryOptions ? (
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {categoryOptions.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                maxLength={60}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                placeholder={categoryPlaceholder}
              />
            )}
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Descripción
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              maxLength={400}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              placeholder="¿Qué vais a construir/investigar y qué buscáis en el equipo?"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="min-h-11 rounded-lg bg-navy px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {pending ? "Creando…" : "Crear grupo"}
          </button>
        </form>
      )}

      {!open && error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {groups.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8">
          <p className="font-display text-base font-semibold text-navy">
            Todavía no hay ningún grupo
          </p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
            {kind === "research"
              ? "Elige una división, ponle título a la pregunta que quieres investigar y abre el equipo."
              : "Elige un ecosistema (EVM, Solana o Stellar), ponle título a tu proyecto y abre el equipo para que se sumen."}
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
            {!open && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex min-h-11 items-center rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                Proponer el primero
              </button>
            )}
            <Link
              href={kind === "research" ? "/research/divisions" : "/build/labs"}
              className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-4 py-2 text-sm text-navy transition hover:bg-slate-50"
            >
              {kind === "research" ? "Ver las divisiones" : "Ver los Labs"}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {groups.map((g) => {
            const isMember = g.members.some((m) => m.id === currentUserId);
            const isFull = g.members.length >= g.capacity;
            const option = categoryOptions?.find((c) => c.slug === g.category);
            return (
              <article
                key={g.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600">
                    {option?.logo && (
                      // eslint-disable-next-line @next/next/no-img-element -- SVG local diminuto
                      <img src={option.logo} alt="" width={20} height={20} className="h-5 w-5 rounded bg-white object-contain p-0.5" />
                    )}
                    {option?.title ?? g.category}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-slate-500">
                    {g.members.length}/{g.capacity}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base text-navy">{g.title}</h3>
                <p className="mt-1 flex-1 text-sm text-slate-600">{g.description}</p>

                <div className="mt-4 flex items-center gap-1.5">
                  {g.members.map((m) => (
                    <span
                      key={m.id}
                      title={m.name ?? "Miembro SSBA"}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 font-mono text-[11px] text-slate-500"
                    >
                      {initials(m.name)}
                    </span>
                  ))}
                </div>

                <div className="mt-4">
                  {isMember ? (
                    <button
                      type="button"
                      onClick={() => leave(g.id)}
                      disabled={pending}
                      className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                    >
                      Salir del grupo
                    </button>
                  ) : isFull ? (
                    <span className="text-sm text-slate-500">Grupo completo</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => join(g.id)}
                      disabled={pending}
                      className="min-h-11 rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60"
                    >
                      Unirme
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
