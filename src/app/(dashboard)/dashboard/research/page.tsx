import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { getGroups } from "@/lib/groups";
import { divisions, bibliography } from "@/lib/research";
import { GroupBoard } from "@/components/dashboard/group-board";
import { EmptyState } from "@/components/dashboard/empty-state";

export default async function Page() {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const groups = await getGroups("research");

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Research</h1>
      <p className="mt-2 text-sm text-slate-600">
        Propón un equipo de investigación o únete a uno: grupos de hasta 5
        personas dentro de las divisiones de Research.
      </p>

      {user ? (
        <GroupBoard
          kind="research"
          groups={groups}
          currentUserId={user.id}
          categoryLabel="División"
          categoryOptions={divisions.map((d) => ({ slug: d.slug, title: d.title }))}
        />
      ) : (
        <EmptyState
          title="No estás en ningún equipo"
          body="Explora las divisiones de investigación y únete a una que te interese."
          cta="Ver divisiones"
          href="/research/divisions"
        />
      )}

      <div className="mt-12">
        <h2 className="font-display text-lg font-semibold text-navy">Bibliografía</h2>
        <p className="mt-1 text-sm text-slate-500">
          Papers e informes de referencia sobre blockchain, DeFi y regulación —
          bancos centrales, Fed, Banco Mundial y organismos internacionales.
        </p>
        <ul className="mt-4 space-y-2">
          {bibliography.map((b) => (
            <li
              key={b.url}
              className="flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-navy hover:text-blue"
                >
                  {b.title} →
                </a>
                <p className="mt-0.5 text-xs text-slate-500">
                  {b.source} · {b.year}
                </p>
              </div>
              <span className="w-fit shrink-0 rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-500">
                {b.topic}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
