import Link from "next/link";
import { ReadingMode } from "@/components/academy/reading-mode";
import { Button } from "@/components/ui";
import { CourseCover } from "@/components/academy/course-cover";
import { LessonVideo } from "@/components/academy/lesson-video";
import { CourseMaterial } from "@/components/academy/course-material";
import { Bibliography } from "@/components/academy/bibliography";
import { TopicToggle } from "@/components/academy/topic-toggle";
import { Quiz } from "@/components/academy/quiz";
import { getPublicQuiz, PASS_RATIO } from "@/lib/quizzes";
import { ContentDiscussion } from "@/components/academy/content-discussion";
import { stageKey } from "@/lib/progress-calc";
import type { Track } from "@/lib/academy";
import { getComments } from "@/lib/content-comments";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";

/**
 * Contenido completo de un itinerario. Se renderiza SOLO en el dashboard.
 * `doneStages` = índices de etapa ya completadas.
 */
export async function TrackContent({
  t,
  doneStages = [],
}: {
  t: Track;
  doneStages?: number[];
}) {
  const doneSet = new Set(doneStages);
  const complete = t.stages.every((_, i) => doneSet.has(i));

  const [comments, session] = await Promise.all([getComments("track", t.slug), auth()]);
  const currentUser = session?.user?.email ? await getUserByEmail(session.user.email) : null;
  return (
    <ReadingMode>
      <div className="mb-6 flex flex-wrap gap-3 font-mono text-xs">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          🧭 Itinerario
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">
          📊 {t.level}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-navy">⏱ {t.hours} h</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-500">Revisado: {t.reviewed}</span>
      </div>

      <CourseCover kind="track" slug={t.slug} className="mb-6" />
      <p className="mb-10 text-xs text-slate-500">{t.sources}</p>

      <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
        {t.overview.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {t.quote && (
        <blockquote className="my-10 border-l-4 border-cyan-500 bg-slate-50 px-5 py-4">
          <p className="text-[15px] italic text-navy">“{t.quote.text}”</p>
          <footer className="mt-2 font-mono text-xs text-slate-500">
            — {t.quote.author},{" "}
            <cite className="not-italic">{t.quote.source}</cite>
          </footer>
        </blockquote>
      )}

      <h2 className="mb-4 mt-12 font-display text-xl font-semibold text-navy">
        Temario
      </h2>
      <p className="mb-3 text-xs text-slate-500">
        Marca cada etapa al completarla, o supera su comprobación (al final de cada etapa) y se marcará sola.
      </p>
      <div className="space-y-2">
        {t.stages.map((s, i) => (
          <TopicToggle
            key={s.title}
            kind="stage"
            slug={stageKey(t.slug, i)}
            title={`${String(i + 1).padStart(2, "0")} · ${s.title}`}
            detail={s.detail}
            initialDone={doneSet.has(i)}
          />
        ))}
      </div>

      <CourseMaterial
        perspectives={t.perspectives}
        concepts={t.concepts}
        units={t.stages}
        unitsTitle="Cada etapa a fondo"
        unitsIntro={`El desarrollo completo de las ${t.stages.length} etapas del temario`}
        anchorPrefix="etapa"
        storageKey={`track:${t.slug}`}
        unitFooter={(i) => (
          <Quiz
            slug={stageKey(t.slug, i)}
            questions={getPublicQuiz(stageKey(t.slug, i))}
            passed={doneSet.has(i)}
            passRatio={PASS_RATIO}
            variant="stage"
          />
        )}
      />

      <h2 className="mb-4 mt-12 font-display text-xl font-semibold text-navy">
        Al terminar sabrás
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {t.outcomes.map((o) => (
          <li key={o} className="flex gap-3 text-sm text-slate-600">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
            {o}
          </li>
        ))}
      </ul>

      <LessonVideo url={t.videoUrl} videos={t.videos} title={`Itinerario ${t.title}`} />

      <Bibliography entries={t.bibliography} />

      <ContentDiscussion
        kind="track"
        slug={t.slug}
        comments={comments}
        currentUserId={currentUser?.id ?? null}
      />

      <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
        {complete ? (
          <span className="font-medium text-cyan-600">
            ✓ Itinerario completado · +40 pts y credencial en tu Passport.
          </span>
        ) : (
          <>
            Completa las {t.stages.length} etapas del temario (arriba) para sumar{" "}
            <strong className="font-medium text-navy">+40 pts</strong> y la
            credencial del itinerario.
          </>
        )}
      </div>

      <div className="mt-12 flex justify-between border-t border-slate-200 pt-6">
        <Link href="/dashboard/courses" className="text-sm text-blue">
          ← Mis cursos
        </Link>
        <Button href="/dashboard" variant="amber">
          Volver al panel →
        </Button>
      </div>
    </ReadingMode>
  );
}
