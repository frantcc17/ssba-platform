import { auth } from "@/auth";
import { EmptyState } from "@/components/dashboard/empty-state";
import { getProgress } from "@/lib/progress";
import { getUserByEmail } from "@/lib/users";

export default async function Page() {
  const session = await auth();
  const email = session?.user?.email;
  const [user, progress] = await Promise.all([
    email ? getUserByEmail(email) : null,
    getProgress(email),
  ]);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 font-display text-2xl font-semibold text-navy">Oportunidades</h1>
      <EmptyState
        title="Sin oportunidades publicadas por ahora"
        body="Las prácticas y ofertas de nuestros partners se publicarán aquí. Mientras tanto, prepara tu perfil para que te encuentren:"
        steps={[
          {
            label: "Completa tu perfil",
            detail: "Universidad, carrera y LinkedIn",
            href: "/dashboard/profile",
            done: !!(user?.university && user?.career && user?.linkedinUrl),
          },
          {
            label: "Consigue tu primer certificado",
            detail: "Blockchain Fundamentals",
            href: "/dashboard/courses",
            done: progress.fundamentalsComplete,
          },
          {
            label: "Únete a un proyecto",
            detail: "Lo que construyes es tu mejor CV",
            href: "/dashboard/projects",
          },
          {
            label: "Conoce a los partners en un evento",
            href: "/dashboard/events",
          },
        ]}
      />
    </div>
  );
}
