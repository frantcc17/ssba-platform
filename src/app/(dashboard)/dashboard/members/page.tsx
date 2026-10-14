import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { canonicalUniversity, normalize } from "@/lib/universities";
import { getPublicProfiles, profileVisibility } from "@/lib/members";
import { EmptyState } from "@/components/dashboard/empty-state";
import { MemberDirectory } from "@/components/members/member-directory";

export const metadata: Metadata = { title: "Miembros · Panel" };

/** Avisos para el propio usuario cuando no aparece en el directorio. */
const notices = {
  off: "Tú no apareces en el directorio. Actívalo en tu perfil para que otros miembros y las empresas de Talento puedan encontrarte.",
  "consent-outdated":
    "Hemos actualizado el directorio: ahora los perfiles también se muestran en Talento → Estudiantes (página pública). Vuelve a activarlo en tu perfil para seguir apareciendo.",
  unverified:
    "Tienes el perfil activado, pero aún no apareces porque tu email no está confirmado. Pulsa «Reenviar email» en el aviso amarillo de arriba y abre el enlace que te llega.",
} as const;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; uni?: string }>;
}) {
  const { q = "", uni } = await searchParams;
  const session = await auth();
  const me = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const onlyMine = uni === "mine" && !!me?.university;
  const mine = me ? profileVisibility(me) : null;

  const members = await getPublicProfiles();

  const needle = normalize(q);
  const filtered = members.filter((m) => {
    if (onlyMine && m.university !== canonicalUniversity(me!.university)) return false;
    if (!needle) return true;
    return [m.name, m.nickname, m.university, m.career, m.skills, m.city]
      .some((field) => field && normalize(field).includes(needle));
  });

  const filterLink = (mineOnly: boolean) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (mineOnly) params.set("uni", "mine");
    const s = params.toString();
    return `/dashboard/members${s ? `?${s}` : ""}`;
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Miembros</h1>
      <p className="mt-2 text-sm text-slate-600">
        Encuentra a gente de tu universidad o con tus mismos intereses para formar
        equipo en Labs, Research o hackathons. Pulsa un perfil para ver su ficha completa.
        Solo aparecen quienes lo activan en su{" "}
        <Link href="/dashboard/profile" className="text-blue">perfil</Link> y tienen el
        email confirmado.
      </p>

      {mine && !mine.visible && (
        <p className="mt-4 rounded-xl border border-amber/40 bg-amber/10 p-4 text-sm text-navy">
          {notices[mine.reason]}{" "}
          {mine.reason !== "unverified" && (
            <Link href="/dashboard/profile" className="font-medium text-blue">
              Ir a mi perfil →
            </Link>
          )}
        </p>
      )}

      <form className="mt-6 flex flex-wrap gap-3" action="/dashboard/members">
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre, universidad, carrera, ciudad o interés (p. ej. DeFi)"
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

      <div className="mt-6">
        {filtered.length === 0 ? (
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
        ) : (
          <MemberDirectory members={filtered} />
        )}
      </div>
    </div>
  );
}
