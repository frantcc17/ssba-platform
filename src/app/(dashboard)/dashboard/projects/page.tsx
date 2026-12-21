import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { getGroups } from "@/lib/groups";
import { labEcosystems } from "@/lib/labs";
import { GroupBoard } from "@/components/dashboard/group-board";
import { EmptyState } from "@/components/dashboard/empty-state";

export default async function Page() {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const groups = await getGroups("project");

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Labs & proyectos</h1>
      <p className="mt-2 text-sm text-slate-600">
        Propón un proyecto o únete a uno: equipos de hasta 5 personas que construyen
        algo real, como en SSBA Labs.
      </p>

      {user ? (
        <GroupBoard
          kind="project"
          groups={groups}
          currentUserId={user.id}
          categoryLabel="Ecosistema"
          categoryOptions={labEcosystems.map((e) => ({ slug: e.slug, title: e.title, logo: e.logo }))}
        />
      ) : (
        <EmptyState
          title="Aún no participas en ningún proyecto"
          body="Únete a una cohorte de Labs o a un hackathon para empezar a construir."
          cta="Ver Labs"
          href="/build/labs"
        />
      )}
    </div>
  );
}
