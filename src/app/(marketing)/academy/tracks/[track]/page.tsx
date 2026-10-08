import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { ModuleIllustration } from "@/components/academy/module-illustration";
import { getTrack } from "@/lib/academy";

// Depende de la sesión (redirige a los miembros al panel): siempre dinámica.
// Sin generateStaticParams para que `auth()` se evalúe en cada petición.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  const t = getTrack(track);
  return { title: t ? `${t.title} · Itinerario` : "Itinerario" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t) notFound();

  // El contenido completo vive en el área de miembros.
  const session = await auth();
  if (session) redirect(`/dashboard/courses/${t.slug}`);

  return (
    <>
      <PageHeader
        eyebrow={`ITINERARIO · ${t.level.toUpperCase()}`}
        title={t.title}
        intro={t.tagline}
      />

      <ProseSection>
        <ModuleIllustration kind={t.illustration} className="mb-8" />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-navy">
              Temario
            </h2>
            <ol className="space-y-2">
              {t.stages.map((s, i) => (
                <li
                  key={s.title}
                  className="rounded-lg border border-slate-200 px-4 py-3"
                >
                  <div className="flex items-center gap-3 text-sm font-medium text-navy">
                    <span className="font-mono text-xs text-blue">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </div>
                  <p className="mt-1 pl-8 text-sm text-slate-600">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-navy">
              Al terminar sabrás
            </h2>
            <ul className="space-y-3">
              {t.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-sm text-slate-600">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b6bff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <h2 className="mt-4 font-display text-lg font-semibold text-navy">
            Contenido para miembros
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            El desarrollo del itinerario, los conceptos clave, la bibliografía con
            fuentes y el vídeo están disponibles en tu panel al iniciar sesión.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Button href="/signup" variant="amber">
              Hazte miembro
            </Button>
            <Button href="/login" variant="ghost">
              Iniciar sesión
            </Button>
          </div>
        </div>
      </ProseSection>
    </>
  );
}
