import type { Metadata } from "next";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { getTalks } from "@/lib/chapter-talks";
import { chapters } from "@/lib/home-content";
import { TalkBoard } from "@/components/dashboard/talk-board";
import { EmptyState } from "@/components/dashboard/empty-state";
import { normalize, universities as allUniversities } from "@/lib/universities";

export const metadata: Metadata = { title: "Chapters · Panel" };

export default async function Page() {
  const session = await auth();
  const user = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  const talks = await getTalks();
  const universities = chapters.map((c) => c.university);
  const defaultUniversity = chapterFor(user?.university);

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
          defaultUniversity={defaultUniversity}
          // Si cambia la universidad del perfil, el formulario arranca con la nueva.
          key={defaultUniversity ?? "none"}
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

/**
 * Chapter que corresponde a la universidad del perfil. El perfil guarda el
 * nombre oficial ("Universidad Complutense de Madrid") y los chapters usan
 * siglas ("UCM"): se cruzan por nombre o siglas normalizados.
 */
function chapterFor(university: string | null | undefined) {
  const mine = normalize(university ?? "");
  if (!mine) return undefined;
  const uni = allUniversities.find((u) => normalize(u.name) === mine || normalize(u.short) === mine);
  const keys = new Set([mine, ...(uni ? [normalize(uni.name), normalize(uni.short)] : [])]);
  return chapters.find((c) => keys.has(normalize(c.university)) || keys.has(normalize(c.short)))
    ?.university;
}
