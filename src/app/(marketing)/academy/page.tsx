import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { CountUp } from "@/components/ui/count-up";
import { CourseCover } from "@/components/academy/course-cover";
import { CourseProgressBadge } from "@/components/academy/academy-progress";
import { FundamentalsPath } from "@/components/academy/fundamentals-path";
import { TrackFilter } from "@/components/academy/track-filter";
import {
  modules,
  tracks,
  certifications,
  totalModulePoints,
} from "@/lib/academy";

export default function AcademyPage() {
  const stats = [
    { n: modules.length, c: "módulos" },
    { n: tracks.length, c: "itinerarios" },
    { n: certifications.length, c: "certificaciones" },
    { n: `${totalModulePoints}`, c: "puntos Passport" },
  ];
  return (
    <>
      <PageHeader
        eyebrow="APRENDE"
        title="SSBA Academy"
        intro="Educación blockchain estructurada, sea cual sea tu carrera. Empieza por los fundamentos, elige un itinerario y certifícate."
      />

      <ProseSection>
        <div data-stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.c}
              className="rounded-xl border border-slate-200 p-6 text-center"
            >
              <div className="font-mono text-4xl font-semibold text-blue">
                <CountUp value={Number(s.n)} />
              </div>
              <div className="mt-1 font-mono text-xs text-slate-500">{s.c}</div>
            </div>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Blockchain Fundamentals">
        <FundamentalsPath
          steps={modules.map((m) => ({
            slug: m.slug,
            number: m.number,
            title: m.title,
          }))}
        />
        <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <Link
              key={m.slug}
              href={`/academy/fundamentals/${m.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-blue hover:shadow-lg"
            >
              <CourseCover kind="module" slug={m.slug} rounded="rounded-none" />
              <CourseProgressBadge kind="module" slug={m.slug} />
              <div className="flex flex-1 flex-col p-4">
                <span className="font-mono text-xs text-vermilion">
                  MÓDULO {String(m.number).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-lg text-navy group-hover:text-blue">
                  {m.title}
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-600">
                  {m.summary}
                </p>
                <p className="mt-3 font-mono text-xs text-slate-500">
                  {m.level} · {m.duration} · +{m.points} pts
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ProseSection>

      <ProseSection title="Itinerarios especializados">
        <TrackFilter
          items={tracks.map((t) => ({
            slug: t.slug,
            card: (
              <Link
                href={`/academy/tracks/${t.slug}`}
                className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-blue hover:shadow-lg"
              >
                <CourseCover
                  kind="track"
                  slug={t.slug}
                  rounded="rounded-none"
                />
                <CourseProgressBadge kind="track" slug={t.slug} />
                <div className="p-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                    {t.level}
                  </span>
                  <h3 className="mt-1 font-display text-lg text-navy group-hover:text-blue">
                    {t.title}
                  </h3>
                  <p className="text-sm text-slate-600">{t.tagline}</p>
                  <p className="mt-3 font-mono text-xs text-slate-500">
                    {t.hours} h · {t.stages.length} etapas
                  </p>
                </div>
              </Link>
            ),
          }))}
        />
        <div className="mt-6">
          <Button href="/academy/certifications" variant="ghost">
            Ver certificaciones →
          </Button>
        </div>
      </ProseSection>
    </>
  );
}
