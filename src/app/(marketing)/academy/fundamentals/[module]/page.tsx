import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { CourseCover } from "@/components/academy/course-cover";
import { readingMinutes } from "@/lib/reading-time";
import { PublicCourse } from "@/components/academy/public-course";
import { getModule } from "@/lib/academy";

// Depende de la sesión (redirige a los miembros al panel): siempre dinámica.
// Sin generateStaticParams para que `auth()` se evalúe en cada petición.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module } = await params;
  const m = getModule(module);
  return { title: m ? `${m.title} · Academy` : "Módulo" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const m = getModule(module);
  if (!m) notFound();

  // El contenido completo vive en el área de miembros.
  const session = await auth();
  if (session) redirect(`/dashboard/fundamentals/${m.slug}`);

  return (
    <>
      <PageHeader
        eyebrow={`MÓDULO ${String(m.number).padStart(2, "0")} · FUNDAMENTALS`}
        title={m.title}
        intro={m.summary}
      />

      <ProseSection>
        <CourseCover kind="module" slug={m.slug} className="mb-8" />
        <PublicCourse
          kind="module"
          level={m.level}
          duration={m.duration}
          description={m.description}
          audience={m.audience}
          prerequisites={m.prerequisites}
          reviewed={m.reviewed}
          units={m.lessons.map((l) => ({ title: l.title, summary: l.summary, minutes: readingMinutes(l) }))}
          outcomes={m.outcomes}
          bibliography={m.bibliography}
          certificate={"Este módulo cuenta para el certificado SSBA Blockchain Fundamentals."}
        />
      </ProseSection>
    </>
  );
}
