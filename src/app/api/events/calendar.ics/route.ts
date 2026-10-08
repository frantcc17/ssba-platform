import { siteConfig } from "@/config/site";
import { toICS, upcomingEvents } from "@/lib/calendar";

// El calendario del usuario lo consulta periódicamente: se regenera cada hora.
export const revalidate = 3600;

/**
 * Feed de suscripción con todos los próximos eventos de SSBA. Quien se
 * suscribe (webcal://) ve aparecer solos los eventos nuevos en su calendario.
 */
export async function GET() {
  const ics = toICS(upcomingEvents(), {
    domain: new URL(siteConfig.url).hostname,
    name: "Eventos SSBA",
  });
  return new Response(ics, {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
