import { auth } from "@/auth";
import { EmptyState } from "@/components/dashboard/empty-state";
import { getProgress } from "@/lib/progress";
import { certifications, modules, tracks } from "@/lib/academy";

export default async function Page() {
  const session = await auth();
  const progress = await getProgress(session?.user?.email);

  const earned: { title: string; detail: string; points: number }[] = [];

  if (progress.fundamentalsComplete) {
    const c = certifications.find((x) => x.slug === "fundamentals");
    earned.push({
      title: c?.title ?? "SSBA Blockchain Fundamentals",
      detail: `${modules.length}/${modules.length} módulos completados`,
      points: c?.points ?? 80,
    });
  }
  for (const t of tracks) {
    if (progress.trackSlugs.has(t.slug)) {
      const c = certifications.find((x) => x.slug === t.slug);
      earned.push({
        title: c?.title ?? `SSBA ${t.title}`,
        detail: `Itinerario ${t.title} completado`,
        points: c?.points ?? 40,
      });
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-6 font-display text-2xl font-semibold text-navy">
        Certificados
      </h1>

      {earned.length === 0 ? (
        <EmptyState
          title="Todavía sin certificados"
          body="Completa el curso Blockchain Fundamentals o un itinerario para obtener tu primer certificado verificable."
          cta="Ir a Mis cursos"
          href="/dashboard/courses"
        />
      ) : (
        <div className="space-y-4">
          {earned.map((e) => (
            <div
              key={e.title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-600">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              </span>
              <div className="flex-1">
                <h2 className="font-display text-lg text-navy">{e.title}</h2>
                <p className="text-sm text-slate-500">{e.detail}</p>
              </div>
              <span className="font-mono text-xs text-cyan-600">
                +{e.points} pts
              </span>
            </div>
          ))}
          <p className="text-xs text-slate-400">
            La emisión de la credencial verificable se realiza a través de nuestro
            partner de credenciales. Este listado refleja los requisitos ya
            cumplidos.
          </p>
        </div>
      )}
    </div>
  );
}
