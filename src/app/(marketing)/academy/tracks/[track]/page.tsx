import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { CourseCover } from "@/components/academy/course-cover";
import { readingMinutes } from "@/lib/reading-time";
import { PublicCourse } from "@/components/academy/public-course";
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
        <CourseCover kind="track" slug={t.slug} className="mb-8" />
        <PublicCourse
          kind="track"
          level={t.level}
          duration={`${t.hours} h`}
          description={t.description}
          audience={t.audience}
          prerequisites={t.prerequisites}
          reviewed={t.reviewed}
          units={t.stages.map((s) => ({ title: s.title, summary: s.detail, minutes: readingMinutes(s) }))}
          outcomes={t.outcomes}
          bibliography={t.bibliography}
          certificate={`Al completar el itinerario obtienes la credencial «Itinerario ${t.title}» en tu Passport.`}
        />
      </ProseSection>
    </>
  );
}
