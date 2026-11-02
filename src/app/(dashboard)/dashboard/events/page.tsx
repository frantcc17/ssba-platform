import type { Metadata } from "next";
import { auth } from "@/auth";
import { getUserByEmail } from "@/lib/users";
import { eventsNarrative, recurringEvents } from "@/lib/events";
import { communityEvents } from "@/lib/community-events";
import { getEventInterestCounts, getUserEventRSVPs } from "@/lib/event-rsvp";
import { formatEventWhen, upcomingEvents } from "@/lib/calendar";
import { siteConfig } from "@/config/site";
import { EventRsvpButton } from "@/components/dashboard/event-rsvp-button";
import { EventRow } from "@/components/dashboard/event-row";
import { AddToCalendar } from "@/components/dashboard/add-to-calendar";
import { EventCover } from "@/components/academy/scene-cover";
import { EventsTimeline } from "@/components/dashboard/events-timeline";
import { groupByMonth } from "@/lib/events-timeline";

const sourceStyle: Record<string, string> = {
  Luma: "bg-[#fdf0e7] text-[#b3541e]",
  Evergreen: "bg-emerald-50 text-emerald-700",
};

export const metadata: Metadata = { title: "Eventos · Panel" };

export default async function Page() {
  const events = [...recurringEvents].sort((a, b) => a.order - b.order);

  const session = await auth();
  const user = session?.user?.email
    ? await getUserByEmail(session.user.email)
    : null;
  const counts = await getEventInterestCounts();
  const myRsvps = user ? await getUserEventRSVPs(user.id) : new Set<string>();
  const upcoming = upcomingEvents();
  // Delegaciones con próxima edición confirmada (y aún no pasada).
  const dated = new Map(upcoming.map((e) => [e.slug, e]));
  // Para suscribirse, el calendario necesita una URL absoluta con webcal://.
  const feedUrl = `${siteConfig.url.replace(/^https?:/, "webcal:")}/api/events/calendar.ics`;

  return (
    <div className="mx-auto max-w-4xl">
      <p className="font-mono text-xs uppercase tracking-widest text-cyan-600">
        SSBA · Eventos
      </p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-navy">
        Nuestro calendario
      </h1>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-navy">
          Próximos eventos
        </h2>
        <a href={feedUrl} className="text-sm text-blue">
          Suscribirme al calendario SSBA →
        </a>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Meetups, talleres de chapter, AMAs y delegaciones con fecha confirmada.
        Añádelos a tu calendario: incluyen recordatorio el día antes.
      </p>

      {upcoming.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:p-8">
          <p className="text-sm text-slate-500">
            No hay eventos con fecha confirmada ahora mismo. Suscríbete al
            calendario y aparecerán solos en cuanto se publiquen.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {upcoming.map((e) => (
            <EventRow
              key={e.slug}
              event={e}
              rsvp={
                user
                  ? {
                      interested: myRsvps.has(e.slug),
                      count: counts[e.slug] ?? 0,
                    }
                  : undefined
              }
            />
          ))}
        </div>
      )}

      <h2 className="mt-12 font-display text-lg font-semibold text-navy">
        Delegaciones: a lo que vamos cada año
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700">
        {eventsNarrative.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <EventsTimeline
        groups={groupByMonth(events, new Set(dated.keys()))}
        cards={Object.fromEntries(
          events.map((e) => [
            e.slug,
            <article
              key={e.slug}
              className="flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5"
            >
              <EventCover slug={e.slug} name={e.name} city={e.city} when={e.when} className="-mx-5 -mt-5 mb-4 w-[calc(100%+2.5rem)]" />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-600">
                  {dated.has(e.slug)
                    ? formatEventWhen(dated.get(e.slug)!)
                    : `${e.when} · fechas por confirmar`}
                </span>
                {e.partner && (
                  <span className="rounded-full bg-amber/20 px-2 py-0.5 font-mono text-[11px] uppercase text-navy">
                    Partner
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-lg text-navy">{e.name}</h3>
              {e.tagline && (
                <p className="font-mono text-xs text-slate-500">{e.tagline}</p>
              )}
              <p className="mt-1 text-sm text-slate-500">
                {e.city} · {e.country}
              </p>

              <p className="mt-3 text-sm text-slate-600">{e.about}</p>

              <div className="mt-3 rounded-lg bg-slate-50 p-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  SSBA aquí
                </p>
                <p className="mt-1 text-sm text-slate-600">{e.ssba}</p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-500"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto space-y-1 pt-4">
                {dated.has(e.slug) && (
                  <AddToCalendar event={dated.get(e.slug)!} />
                )}
                <a
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-blue"
                >
                  Web del evento →
                </a>
              </div>

              {user ? (
                <EventRsvpButton
                  eventSlug={e.slug}
                  initialInterested={myRsvps.has(e.slug)}
                  initialCount={counts[e.slug] ?? 0}
                />
              ) : (
                <p className="mt-4 font-mono text-xs text-slate-500">
                  {counts[e.slug] ?? 0} interesados
                </p>
              )}
            </article>,
          ]),
        )}
      />

      <p className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        Las plazas de cada delegación se abren en el chapter unas semanas antes.
        Tener puntos en el Passport y participar en Labs o Research da
        prioridad.
      </p>

      {/* Solo se muestra cuando hay eventos de la comunidad que destacar. */}
      {communityEvents.length > 0 && (
        <>
          <h2 className="mt-10 font-display text-lg font-semibold text-navy">
            Eventos de Luma y Evergreen
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Eventos de blockchain publicados por la comunidad en Luma y
            Evergreen.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {communityEvents.map((e) => (
              <a
                key={e.url}
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300"
              >
                <span
                  className={`w-fit rounded-full px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${sourceStyle[e.source]}`}
                >
                  {e.source}
                </span>
                <h3 className="mt-2 font-display text-base text-navy">
                  {e.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {e.date} · {e.city}
                </p>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
