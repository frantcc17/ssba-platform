import Link from "next/link";
import { LessonInteractive } from "@/components/academy/interactive/lesson-interactive";
import { ReadingMode } from "@/components/academy/reading-mode";
import { Button } from "@/components/ui";
import { CourseCover } from "@/components/academy/course-cover";
import { LessonVideo } from "@/components/academy/lesson-video";
import { CourseMaterial } from "@/components/academy/course-material";
import { Bibliography } from "@/components/academy/bibliography";
import { Quiz } from "@/components/academy/quiz";
import { ContentDiscussion } from "@/components/academy/content-discussion";
import { modules, type Module } from "@/lib/academy";
import { getPublicQuiz, PASS_RATIO } from "@/lib/quizzes";
import { getComments } from "@/lib/content-comments";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";

/**
 * Contenido completo de un módulo de Fundamentals.
 * Se renderiza SOLO dentro del dashboard (área de miembros).
 * `basePath` controla los enlaces prev/next.
 */
export async function ModuleContent({
  m,
  basePath = "/dashboard/fundamentals",
  done = false,
}: {
  m: Module;
  basePath?: string;
  done?: boolean;
}) {
  const idx = modules.findIndex((x) => x.slug === m.slug);
  const prev = modules[idx - 1];
  const next = modules[idx + 1];

  const [comments, session] = await Promise.all([getComments("module", m.slug), auth()]);
  const currentUser = session?.user?.email ? await getUserByEmail(session.user.email) : null;

  return (
    <ReadingMode>
      <div className="mb-6 flex flex-wrap gap-3 font-mono text-xs">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          ⏱ {m.duration}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          🏅 +{m.points} pts Passport
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">📊 {m.level}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-500">Revisado: {m.reviewed}</span>
      </div>

      <CourseCover kind="module" slug={m.slug} className="mb-6" />
      <p className="mb-10 text-xs text-slate-500">{m.sources}</p>

      <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
        {m.overview.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {m.quote && (
        <blockquote className="my-10 border-l-4 border-cyan-500 bg-slate-50 px-5 py-4">
          <p className="text-[15px] italic text-navy">“{m.quote.text}”</p>
          <footer className="mt-2 font-mono text-xs text-slate-500">
            — {m.quote.author},{" "}
            <cite className="not-italic">{m.quote.source}</cite>
          </footer>
        </blockquote>
      )}

      <CourseMaterial
        perspectives={m.perspectives}
        concepts={m.concepts}
        units={m.lessons}
        unitsTitle="Temario desarrollado"
        unitsIntro={`Las ${m.lessons.length} lecciones del módulo, explicadas a fondo`}
        anchorPrefix="leccion"
        storageKey={`module:${m.slug}`}
        unitFooter={(i) => <LessonInteractive slug={m.slug} index={i} />}
      />

      <h2 className="mb-4 mt-12 font-display text-xl font-semibold text-navy">
        Al terminar sabrás
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {m.outcomes.map((o) => (
          <li key={o} className="flex gap-3 text-sm text-slate-600">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
            {o}
          </li>
        ))}
      </ul>

      {m.caseStudy && (
        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-vermilion">Caso de estudio</p>
          <h2 className="mt-1 font-display text-xl font-semibold text-navy">{m.caseStudy.title}</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700">
            {m.caseStudy.content.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <LessonVideo url={m.videoUrl} videos={m.videos} title={m.title} />

      <Bibliography entries={m.bibliography} />

      <Quiz
        slug={m.slug}
        questions={getPublicQuiz(m.slug)}
        passed={done}
        passRatio={PASS_RATIO}
        points={m.points}
      />

      <ContentDiscussion
        kind="module"
        slug={m.slug}
        comments={comments}
        currentUserId={currentUser?.id ?? null}
      />

      <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <span
          className={`font-mono text-xs ${done ? "text-cyan-600" : "text-slate-500"}`}
        >
          {done ? "✓ Completado" : "○ Pendiente"}
        </span>
        <span className="text-sm text-slate-500">
          {done ? "Has sumado " : "Supera la autoevaluación para sumar "}
          <strong className="font-medium text-navy">+{m.points} pts</strong> a tu
          Passport.
        </span>
      </div>

      <div className="mt-12 flex justify-between border-t border-slate-200 pt-6">
        {prev ? (
          <Link href={`${basePath}/${prev.slug}`} className="text-sm text-blue">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`${basePath}/${next.slug}`} className="text-sm text-blue">
            {next.title} →
          </Link>
        ) : (
          <Button href="/dashboard" variant="amber">
            Volver al panel →
          </Button>
        )}
      </div>
    </ReadingMode>
  );
}
