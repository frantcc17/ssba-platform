import { formatTalkDay, phaseLabel, talkPhase } from "@/lib/talk-phase";

/**
 * Charla de un chapter en las páginas públicas: sin apuntados, solo si está en
 * proceso o finalizada, su día y su enlace.
 */
export function PublicTalkCard({
  talk,
  showUniversity = false,
}: {
  talk: {
    university?: string;
    title: string;
    subjects: string;
    scheduledAt: Date | string | null;
    link: string | null;
  };
  showUniversity?: boolean;
}) {
  const phase = talkPhase(talk.scheduledAt);
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
            phase === "finalizada" ? "bg-slate-100 text-slate-500" : "bg-cyan-500 text-white"
          }`}
        >
          {phaseLabel[phase]}
        </span>
        {showUniversity && talk.university && (
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">{talk.university}</span>
        )}
      </div>
      <h3 className="mt-3 font-display text-lg text-navy">{talk.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{talk.subjects}</p>
      {talk.scheduledAt && (
        <p className="mt-3 text-sm font-medium text-navy">📅 {formatTalkDay(talk.scheduledAt)}</p>
      )}
      {talk.link && (
        <a
          href={talk.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto pt-3 text-sm font-medium text-blue hover:underline"
        >
          {phase === "finalizada" ? "Ver la charla" : "Enlace de la charla"} ↗
        </a>
      )}
    </article>
  );
}
