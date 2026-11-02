import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { TopicToggle } from "@/components/academy/topic-toggle";
import { TrackContent } from "@/components/academy/track-content";
import { getProgress } from "@/lib/progress";
import { getCourse, getCourses } from "@/lib/courses";
import { getTrack } from "@/lib/academy";

export function generateStaticParams() {
  return getCourses().map((c) => ({ course: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ course: string }>;
}): Promise<Metadata> {
  const { course } = await params;
  const c = getCourse(course);
  return { title: c ? `${c.title} · Mis cursos` : "Curso" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course } = await params;
  const c = getCourse(course);
  if (!c) notFound();

  const session = await auth();
  const progress = await getProgress(session?.user?.email);

  const done = c.topics.filter((t) =>
    t.kind === "module"
      ? progress.moduleSlugs.has(t.slug)
      : progress.stageSlugs.has(t.slug),
  ).length;
  const total = c.topics.length;
  const pct = Math.round((done / total) * 100);

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/dashboard/courses"
        className="font-mono text-xs text-slate-500 hover:text-blue"
      >
        ← Mis cursos
      </Link>

      <div className="mt-3 flex items-center gap-2">
        <h1 className="font-display text-2xl font-semibold text-navy">
          {c.title}
        </h1>
        <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-600">
          {c.level}
        </span>
      </div>
      <p className="mt-1 text-sm text-slate-600">{c.subtitle}</p>

      <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-navy">Tu progreso</span>
          <span className="font-mono text-xs text-slate-500">
            {done}/{total} · {pct}%
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded bg-slate-100">
          <div className="h-full bg-cyan-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {c.type === "fundamentals" ? (
        <div className="mt-8 space-y-2">
          {c.topics.map((t) => (
            <TopicToggle
              key={t.slug}
              kind="module"
              slug={t.slug}
              title={t.title}
              detail={
                progress.moduleSlugs.has(t.slug)
                  ? t.detail
                  : `${t.detail ? `${t.detail} · ` : ""}Se completa al aprobar su autoevaluación`
              }
              href={t.href}
              initialDone={progress.moduleSlugs.has(t.slug)}
              readOnly
            />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <TrackContent
            t={getTrack(c.slug)!}
            doneStages={getTrack(c.slug)!.stages
              .map((_, i) => i)
              .filter((i) => progress.stageSlugs.has(`${c.slug}#${i}`))}
          />
        </div>
      )}
    </div>
  );
}
