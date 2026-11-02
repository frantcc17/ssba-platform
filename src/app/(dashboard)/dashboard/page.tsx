import Link from "next/link";
import { auth } from "@/auth";
import { Logo } from "@/components/layout/logo";
import { OnboardingChecklist } from "@/components/dashboard/onboarding";
import { QuickStart } from "@/components/dashboard/quick-start";
import { PassportCard } from "@/components/passport/passport-card";
import { getProgress } from "@/lib/progress";
import { getUserByEmail } from "@/lib/users";
import { getUserEventRSVPs } from "@/lib/event-rsvp";
import { buildOnboardingSteps } from "@/lib/dashboard";
import { modules } from "@/lib/academy";
import { formatEventWhen, upcomingEvents } from "@/lib/calendar";
import { MyEvents } from "@/components/dashboard/my-events";
import { ContinueCard } from "@/components/dashboard/continue-card";
import { continueTarget } from "@/lib/continue";
import { getActivityDates } from "@/lib/community-stats";
import { ActivityHeatmap } from "@/components/dashboard/activity-heatmap";

export default async function DashboardPage() {
  const session = await auth();
  const name = session?.user?.name;
  const email = session?.user?.email;
  const [progress, user] = await Promise.all([
    getProgress(email),
    email ? getUserByEmail(email) : null,
  ]);
  const fPct = Math.round((progress.moduleCount / modules.length) * 100);

  const [eventRsvps, activity] = user
    ? await Promise.all([getUserEventRSVPs(user.id), getActivityDates(user.id).catch(() => [])])
    : [new Set<string>(), []];
  const upcoming = upcomingEvents();
  const myUpcoming = upcoming.filter((e) => eventRsvps.has(e.slug));
  const onboardingSteps = buildOnboardingSteps({
    profileComplete: !!(user?.nickname && user?.avatarUrl),
    hasUniversity: !!user?.university,
    startedFundamentals: progress.moduleCount > 0,
    hasEventRsvp: eventRsvps.size > 0,
    joinedCommunity: !!user?.communityJoinedAt,
    nextEvent: upcoming[0] && { title: upcoming[0].title, when: formatEventWhen(upcoming[0]) },
  });

  const onboardingDone = onboardingSteps.every((s) => s.done);

  return (
    <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8">
      {/* Bienvenida con el logo */}
      <div className="grain relative isolate overflow-hidden rounded-2xl bg-navy px-5 py-7 sm:px-8 sm:py-10">
        <div aria-hidden className="glow-brand absolute -right-20 -top-24 -z-10 h-72 w-96 opacity-60" />
        <Logo variant="dark" height={28} href="" />
        <h1 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
          Bienvenido/a{name ? `, ${name}` : ""} 👋
        </h1>
        <p className="mt-2 max-w-lg text-slate-300">
          {onboardingDone
            ? "Sigue aprendiendo, apúntate a lo próximo y suma puntos a tu Passport."
            : "Tu recorrido en SSBA empieza aquí. Completa los primeros pasos para ganar tus primeros puntos y tu primera credencial."}
        </p>
      </div>

      <ContinueCard target={continueTarget(progress)} />

      {user && <ActivityHeatmap dates={activity} />}

      <MyEvents mine={myUpcoming} next={upcoming[0]} />

      {/* Los primeros pasos desaparecen cuando están todos hechos. */}
      {!onboardingDone && <OnboardingChecklist steps={onboardingSteps} />}

      <PassportCard passport={progress.passport} />

      {/* Acceso a Mis cursos */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-navy">
            Mis cursos
          </h2>
          <span className="font-mono text-xs text-slate-500">
            Fundamentals {progress.moduleCount}/{modules.length}
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded bg-slate-100">
          <div className="h-full bg-cyan-500" style={{ width: `${fPct}%` }} />
        </div>
        <Link
          href="/dashboard/courses"
          className="mt-4 inline-block text-sm text-blue"
        >
          Elegir curso o itinerario →
        </Link>
      </section>

      <QuickStart />
    </div>
  );
}
