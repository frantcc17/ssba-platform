import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { EmptyState } from "@/components/dashboard/empty-state";
import { canonicalUniversity } from "@/lib/universities";

export const metadata: Metadata = { title: "Red de Alumni · Panel" };

function initials(name: string) {
  const source = name.trim() || "?";
  return source
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default async function Page() {
  const alumni = (await prisma.user.findMany({
    where: { isAlumni: true },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      nickname: true,
      avatarUrl: true,
      university: true,
      career: true,
      alumniHelp: true,
      linkedinUrl: true,
    },
  })).map((a) => ({ ...a, university: canonicalUniversity(a.university) }));

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Red de Alumni</h1>
      <p className="mt-2 text-sm text-slate-600">
        Miembros que ya no son estudiantes activos pero siguen conectados a
        SSBA — mentoría, charlas, contactos. Marca tu propio perfil como
        alumni desde{" "}
        <a href="/dashboard/profile" className="text-blue">
          Perfil
        </a>{" "}
        cuando te toque a ti.
      </p>

      {alumni.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Todavía no hay nadie en la Red de Alumni"
            body="En cuanto un miembro marque su perfil como alumni, aparecerá aquí. Mientras tanto:"
            steps={[
              {
                label: "¿Ya has terminado la carrera? Márcate como alumni",
                detail: "En tu perfil, y cuenta en qué puedes ayudar",
                href: "/dashboard/profile",
              },
              { label: "Conoce a los miembros", href: "/dashboard/members" },
              { label: "Propón una charla en tu chapter", href: "/dashboard/chapters" },
            ]}
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {alumni.map((a) => (
            <article key={a.id} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 font-mono text-sm text-slate-500">
                {a.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- data: URL
                  <img src={a.avatarUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  initials(a.nickname ?? a.name ?? "?")
                )}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-base text-navy">
                  {a.name ?? (a.nickname ? `@${a.nickname}` : "Miembro SSBA")}
                </h3>
                <p className="text-xs text-slate-500">
                  {[a.career, a.university].filter(Boolean).join(" · ") || "—"}
                </p>
                {a.alumniHelp && (
                  <p className="mt-2 text-sm text-slate-600">
                    <span className="font-medium text-navy">Ofrece:</span> {a.alumniHelp}
                  </p>
                )}
                {a.linkedinUrl && (
                  <a
                    href={a.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm text-blue"
                  >
                    LinkedIn →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
