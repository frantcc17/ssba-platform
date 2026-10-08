import { siteConfig } from "@/config/site";
import { getCalendarEvent, toICS } from "@/lib/calendar";

/** Descarga un evento como .ics (Apple Calendar, Outlook...), con recordatorios. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const event = getCalendarEvent(slug);
  if (!event) return new Response("Evento no encontrado", { status: 404 });

  const ics = toICS([event], { domain: new URL(siteConfig.url).hostname });
  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.ics"`,
    },
  });
}
