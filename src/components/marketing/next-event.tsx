import Link from "next/link";
import { formatEventWhen, upcomingEvents } from "@/lib/calendar";
import { AddToCalendar } from "@/components/dashboard/add-to-calendar";
import { Countdown } from "@/components/ui/countdown";

/** Cuenta atrás al próximo evento con fecha confirmada (no se muestra si no hay ninguno). */
export function NextEvent() {
  const e = upcomingEvents()[0];
  if (!e) return null;
  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <div data-reveal className="grain relative isolate overflow-hidden rounded-3xl bg-navy p-6 text-white sm:p-8">
        <div aria-hidden className="glow-brand absolute -right-20 -top-24 -z-10 h-72 w-[30rem] opacity-60" />
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber">Próximo evento</p>
            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{e.title}</h2>
            <p className="mt-1 text-white/70">
              {formatEventWhen(e)} · {e.location}
            </p>
            <div className="mt-4 [&_a]:text-cyan [&_span]:text-white/60">
              <AddToCalendar event={e} />
            </div>
          </div>
          <div>
            <Countdown to={e.start.toISOString()} dark />
            <Link href="/signup" className="mt-3 inline-block text-sm text-white/80 underline-offset-4 hover:underline">
              Ven con la delegación SSBA →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
