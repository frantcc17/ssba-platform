import type { Metadata } from "next";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { getTalks } from "@/lib/chapter-talks";
import { chapters } from "@/lib/home-content";
import { TalkBoard } from "@/components/dashboard/talk-board";
import { EmptyState } from "@/components/dashboard/empty-state";

export const metadata: Metadata = { title: "Chapters · Panel" };

export default async function Page() {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const talks = await getTalks();
  const universities = chapters.map((c) => c.university);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Chapters</h1>
      <p className="mt-2 text-sm text-slate-600">
        Propón una charla para tu universidad: tema, ponentes y materias de
        interés. En cuanto se apuntan 20 personas, se confirma sola y el
        chapter se encarga de organizarla.
      </p>

      {user ? (
        <TalkBoard
          talks={talks}
          currentUserId={user.id}
          universities={universities}
          defaultUniversity={user.university ?? undefined}
        />
      ) : (
        <EmptyState
          title="Inicia sesión para proponer o apuntarte a una charla"
          body="Las charlas universitarias se organizan entre los miembros de cada chapter."
          cta="Ver chapters"
          href="/chapters"
        />
      )}
    </div>
  );
}
