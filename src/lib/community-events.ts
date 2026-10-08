/**
 * Eventos de blockchain publicados en Luma y Evergreen que SSBA quiere
 * destacar en el panel (además de las citas fijas de `events.ts`).
 *
 * Sin integración en vivo con esas plataformas (no hay credenciales/IDs de
 * calendario configurados) — esta lista se mantiene a mano, igual que el
 * resto del contenido del sitio: cuando se publique un evento relevante en
 * Luma o Evergreen, se añade aquí una entrada con su link real.
 *
 * Ejemplo de entrada:
 * {
 *   title: "ETH Madrid Meetup",
 *   source: "Luma",
 *   date: "15 oct. 2026",
 *   city: "Madrid",
 *   url: "https://lu.ma/xxxxxxxx",
 * }
 */

export type CommunityEvent = {
  title: string;
  source: "Luma" | "Evergreen";
  date: string;
  city: string;
  url: string;
};

export const communityEvents: CommunityEvent[] = [];
