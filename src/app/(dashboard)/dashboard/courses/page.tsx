import Link from "next/link";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { getProgress } from "@/lib/progress";
import { getCourses } from "@/lib/courses";
import { CourseCover } from "@/components/academy/course-cover";

export const metadata: Metadata = { title: "Mis cursos · Panel" };

export default async function Page() {
  const session = await auth();
  const progress = await getProgress(session?.user?.email);
  const courses = getCourses();

  const isDone = (kind: "module" | "stage", slug: string) =>
    kind === "module"
      ? progress.moduleSlugs.has(slug)
      : progress.stageSlugs.has(slug);

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-display text-2xl font-semibold text-navy">Mis cursos</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">
        Elige Blockchain Fundamentals o un itinerario y sigue tu progreso. Marca
        cada tema al terminarlo: los puntos y tu Passport se actualizan solos.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {courses.map((c) => {
          const total = c.topics.length;
          const done = c.topics.filter((t) => isDone(t.kind, t.slug)).length;
          const pct = Math.round((done / total) * 100);
          const complete = done === total;

          return (
            <Link
              key={c.slug}
              href={c.href}
              className={`group flex flex-col overflow-hidden rounded-2xl transition ${
                complete ? "card-premium" : "border border-slate-200 bg-white hover:border-blue hover:shadow-md"
              }`}
            >
              <CourseCover
                kind={c.type === "fundamentals" ? "course" : "track"}
                slug={c.slug}
                rounded="rounded-none"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-lg text-navy group-hover:text-blue">
                    {c.title}
                  </h2>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-cyan-600">
                    {c.level}
                  </span>
                </div>
                <p className="mt-1 flex-1 text-sm text-slate-500">{c.subtitle}</p>

                <div className="mt-4">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                    <span>{complete ? "Completado ✓" : "Progreso"}</span>
                    <span>
                      {done}/{total}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-slate-100">
                    <div
                      className="h-full bg-cyan-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
