import Link from "next/link";
import { Button } from "@/components/ui";
import { ModuleIllustration } from "@/components/academy/module-illustration";
import { LessonVideo } from "@/components/academy/lesson-video";
import { PerspectivesSection } from "@/components/academy/perspectives-section";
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
    <div>
      <div className="mb-6 flex flex-wrap gap-3 font-mono text-xs">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          ⏱ {m.duration}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          🏅 +{m.points} pts Passport
        </span>
      </div>

      <ModuleIllustration kind={m.illustration} className="mb-6" />
      <p className="mb-10 text-xs text-slate-400">{m.sources}</p>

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

      <PerspectivesSection perspectives={m.perspectives} />

      <h2 className="mb-4 mt-12 font-display text-xl font-semibold text-navy">
        Conceptos clave
      </h2>
      <dl className="grid gap-4 sm:grid-cols-2">
        {m.concepts.map((c) => (
          <div key={c.term} className="rounded-xl border border-slate-200 p-4">
            <dt className="font-display text-sm font-semibold text-navy">
              {c.term}
            </dt>
            <dd className="mt-1 text-sm text-slate-600">{c.definition}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mb-2 mt-12 font-display text-xl font-semibold text-navy">
        Temario desarrollado
      </h2>
      <p className="mb-6 text-sm text-slate-500">
        Las {m.lessons.length} lecciones del módulo, explicadas a fondo.
      </p>
      <div className="space-y-10">
        {m.lessons.map((l, i) => (
          <article key={l.title} id={`leccion-${i + 1}`} className="scroll-mt-24">
            <h3 className="flex items-center gap-3 font-display text-lg font-semibold text-navy">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue/10 font-mono text-xs text-blue">
                {String(i + 1).padStart(2, "0")}
              </span>
              {l.title}
            </h3>
            <div className="mt-3 space-y-4 pl-10 text-[15px] leading-relaxed text-slate-700">
              {l.content.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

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

      <LessonVideo url={m.videoUrl} urlEs={m.videoUrlEs} title={m.title} />

      <Bibliography entries={m.bibliography} />

      <Quiz
        slug={m.slug}
        questions={getPublicQuiz(m.slug)}
        passed={done}
        passRatio={PASS_RATIO}
      />

      <ContentDiscussion
        kind="module"
        slug={m.slug}
        comments={comments}
        currentUserId={currentUser?.id ?? null}
      />

      <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <span
          className={`font-mono text-xs ${done ? "text-cyan-600" : "text-slate-400"}`}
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
    </div>
  );
}
