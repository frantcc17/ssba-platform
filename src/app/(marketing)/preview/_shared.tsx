import Link from "next/link";
import { buildHeroNetwork } from "@/lib/hero-network";
import { getPresence, presenceCount, presenceProvinces } from "@/lib/presence";
import { buildAchievements } from "@/lib/constants";
import { partners } from "@/lib/partners";
import { modules, tracks } from "@/lib/academy";
import { formatEventWhen, relativeWhen, upcomingEvents } from "@/lib/calendar";

/** Datos reales de la portada, compartidos por las tres propuestas de diseño. */
export async function getHomeData() {
  const presence = await getPresence();
  const net = buildHeroNetwork(presenceProvinces(presence));
  const next = upcomingEvents()[0];
  return {
    net,
    universities: presenceCount(presence),
    provinces: net.memberNodes.length,
    achievements: buildAchievements(presenceCount(presence)),
    partners: partners.filter((p) => p.logo),
    modules: modules.length,
    tracks: tracks.length,
    nextEvent: next && {
      title: next.title,
      when: formatEventWhen(next),
      relative: relativeWhen(next),
      location: next.location,
    },
  };
}

/** Textura de grano fino (ruido SVG) para quitar el aspecto plano de los fondos. */
export const grain = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
} as const;

/** Barra para saltar entre las propuestas (solo en local, no se publica). */
export function PreviewBar({ current }: { current: "glass" | "bento" | "editorial" }) {
  const items = [
    { key: "glass", label: "1 · Glass" },
    { key: "bento", label: "2 · Bento oscuro" },
    { key: "editorial", label: "3 · Editorial" },
  ] as const;
  return (
    <div className="sticky top-16 z-40 flex justify-center px-4 py-3">
      <nav className="flex flex-wrap items-center gap-1 rounded-full border border-slate-300 bg-white/90 p-1 text-sm shadow-lg backdrop-blur">
        <span className="px-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">Vista previa</span>
        {items.map((i) => (
          <Link
            key={i.key}
            href={`/preview/${i.key}`}
            className={`rounded-full px-3 py-1.5 font-medium transition ${
              current === i.key ? "bg-navy text-white" : "text-navy hover:bg-slate-100"
            }`}
          >
            {i.label}
          </Link>
        ))}
        <Link href="/" className="rounded-full px-3 py-1.5 text-slate-500 hover:bg-slate-100">
          Actual
        </Link>
      </nav>
    </div>
  );
}
