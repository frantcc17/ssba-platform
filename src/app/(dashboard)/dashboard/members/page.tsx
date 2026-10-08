import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { getUserByEmail } from "@/lib/users";
import { normalize } from "@/lib/universities";
import { EmptyState } from "@/components/dashboard/empty-state";

export const metadata: Metadata = { title: "Miembros · Panel" };

function initials(name: string) {
  return (name.trim() || "?")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; uni?: string }>;
}) {
  const { q = "", uni } = await searchParams;
  const session = await auth();
  const me = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const onlyMine = uni === "mine" && !!me?.university;

  // Solo perfiles que lo han activado y con email confirmado. Nunca seleccionar `email`.
  const members = await prisma.user.findMany({
    where: { directoryVisible: true, emailVerified: { not: null } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      nickname: true,
      avatarUrl: true,
      university: true,
      career: true,
      skills: true,
      bio: true,
      isAlumni: true,
      githubUrl: true,
      linkedinUrl: true,
      portfolioUrl: true,
    },
  });

  const needle = normalize(q);
  const filtered = members.filter((m) => {
    if (onlyMine && normalize(m.university ?? "") !== normalize(me!.university!)) return false;
    if (!needle) return true;
    return [m.name, m.nickname, m.university, m.career, m.skills]
      .some((field) => field && normalize(field).includes(needle));
  });

  const filterLink = (mine: boolean) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (mine) params.set("uni", "mine");
    const s = params.toString();
    return `/dashboard/members${s ? `?${s}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Miembros</h1>
      <p className="mt-2 text-sm text-slate-600">
        Encuentra a gente de tu universidad o con tus mismos intereses para formar
        equipo en Labs, Research o hackathons. Solo aparecen quienes lo activan en su{" "}
        <Link href="/dashboard/profile" className="text-blue">perfil</Link> y tienen el
        email confirmado.
      </p>

      {/* Lo ha activado, pero falta confirmar el email: decirle por qué no sale. */}
      {me?.directoryVisible && !me.emailVerified && (
        <p className="mt-4 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-navy">
          Tienes el directorio activado, pero <strong className="font-medium">aún no apareces
          porque tu email no está confirmado</strong>. Pulsa «Reenviar email» en el aviso amarillo
          de arriba, abre el enlace que te llega y aparecerás aquí.
        </p>
      )}

      {me && !me.directoryVisible && (
        <p className="mt-4 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-navy">
          Tú no apareces en el directorio.{" "}
          <Link href="/dashboard/profile" className="font-medium text-blue">
            Actívalo en tu perfil
          </Link>{" "}
          para que otros miembros puedan encontrarte.
        </p>
      )}

      <form className="mt-6 flex flex-wrap gap-3" action="/dashboard/members">
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre, universidad, carrera o interés (p. ej. DeFi)"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm"
        />
        {onlyMine && <input type="hidden" name="uni" value="mine" />}
        <button className="rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white">Buscar</button>
      </form>
      {me?.university && (
        <div className="mt-3 flex gap-2 text-sm">
          <Link
            href={filterLink(false)}
            className={`rounded-full px-3 py-1 ${!onlyMine ? "bg-navy text-white" : "border border-slate-200 text-slate-600"}`}
          >
            Todos
          </Link>
          <Link
            href={filterLink(true)}
            className={`rounded-full px-3 py-1 ${onlyMine ? "bg-navy text-white" : "border border-slate-200 text-slate-600"}`}
          >
            De mi universidad
          </Link>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title={members.length === 0 ? "Todavía no hay nadie en el directorio" : "Sin resultados"}
            body={
              members.length === 0
                ? "Sé la primera persona: activa tu perfil en el directorio."
                : "Prueba con otra búsqueda o quita el filtro de universidad."
            }
            cta="Ir a mi perfil"
            href="/dashboard/profile"
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {filtered.map((m) => {
            const display = m.name ?? (m.nickname ? `@${m.nickname}` : "Miembro SSBA");
            const links = [
              ["GitHub", m.githubUrl],
              ["LinkedIn", m.linkedinUrl],
              ["Web", m.portfolioUrl],
            ].filter((l): l is [string, string] => !!l[1]);
            return (
              <article key={m.id} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-sm text-slate-500">
                  {m.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- data: URL
                    <img src={m.avatarUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    initials(display)
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-display text-base text-navy">{display}</h3>
                    {m.nickname && m.name && (
                      <span className="font-mono text-xs text-slate-400">@{m.nickname}</span>
                    )}
                    {m.isAlumni && (
                      <span className="rounded-full bg-amber/20 px-2 py-0.5 font-mono text-[10px] uppercase text-navy">
                        Alumni
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {[m.career, m.university].filter(Boolean).join(" · ") || "—"}
                  </p>
                  {m.bio && <p className="mt-2 line-clamp-3 text-sm text-slate-600">{m.bio}</p>}
                  {m.skills && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.skills
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .slice(0, 6)
                        .map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] text-slate-500"
                          >
                            {s}
                          </span>
                        ))}
                    </div>
                  )}
                  {links.length > 0 && (
                    <div className="mt-2 flex gap-3 text-sm">
                      {links.map(([label, href]) => (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-blue">
                          {label} →
                        </a>
                      ))}
                    </div>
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
