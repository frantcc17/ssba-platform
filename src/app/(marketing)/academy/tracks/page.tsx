import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { tracks } from "@/lib/academy";

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="ACADEMY · TRACKS"
        title="Itinerarios"
        intro="Tras los fundamentos, elige un camino según tu perfil y hacia dónde quieres ir."
      />
      <ProseSection>
        <div className="space-y-4">
          {tracks.map((t) => (
            <Link
              key={t.slug}
              href={`/academy/tracks/${t.slug}`}
              className="block rounded-xl border border-slate-200 p-6 transition hover:border-blue"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl text-navy">{t.title}</h3>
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
            </Link>
          ))}
        </div>
      </ProseSection>
    </>
  );
}
