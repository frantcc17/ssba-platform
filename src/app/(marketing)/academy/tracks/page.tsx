import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { tracks } from "@/lib/academy";
import { CourseCover } from "@/components/academy/course-cover";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="ACADEMY · ITINERARIOS"
        title="Itinerarios"
        intro="Tras los fundamentos, elige un camino según tu perfil y hacia dónde quieres ir."
      />
      <ProseSection>
        <div className="space-y-4">
          {tracks.map((t) => (
            <Link
              key={t.slug}
              href={`/academy/tracks/${t.slug}`}
              className="group grid gap-5 overflow-hidden rounded-xl border border-slate-200 p-4 transition hover:border-blue hover:shadow-sm md:grid-cols-[260px_1fr]"
            >
              <CourseCover kind="track" slug={t.slug} rounded="rounded-lg" />
              <div className="md:py-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-navy group-hover:text-blue">{t.title}</h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                    {t.level}
                  </span>
                </div>
                <p className="mt-1 text-slate-600">{t.tagline}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {t.stages.map((s, i) => (
                    <span key={s.title} className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs text-navy">
                        {s.title}
                      </span>
                      {i < t.stages.length - 1 && <span className="text-slate-300">→</span>}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </ProseSection>
    </>
  );
}
