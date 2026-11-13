/**
 * «Nuestra historia: de Europa a toda España». Se muestra en Sobre SSBA y en
 * Gobernanza. Para añadir un hito, añade una entrada en el orden correcto.
 *
 * En `text`, `{universities}` y `{provinces}` se sustituyen por las cifras
 * reales de presencia (las mismas del mapa de la portada).
 */
export type HistoryMilestone = {
  /** Fecha o etapa: "2023/2024", "Europa"... */
  when: string;
  place: string;
  text: string;
  /** Color del hito (variable CSS de globals.css). */
  color: string;
  href?: string;
};

export const history: HistoryMilestone[] = [
  {
    when: "Europa",
    place: "ESBC",
    text: "Todo empieza en la Europe Students Blockchain Coalition, la red que une a las asociaciones universitarias de blockchain de Europa.",
    color: "var(--color-violet)",
    href: "/about/partners",
  },
  {
    when: "2023/2024",
    place: "Bilbao",
    text: "Nace el primer grupo de SSBA en Bizkaia: primeras formaciones y primeros miembros.",
    color: "var(--color-vermilion)",
  },
  {
    when: "2025/2026",
    place: "Madrid",
    text: "Madrid se convierte en nuestro centro: eventos del sector, partners y nuevos miembros.",
    color: "var(--color-amber)",
  },
  {
    when: "2026/27",
    place: "España",
    text: "{universities} universidades en {provinces} provincias y un University Tour nacional que arranca el 26 de noviembre en la Universidad Carlos III.",
    color: "var(--color-cyan)",
    href: "/chapters",
  },
];

export function fillHistoryText(text: string, counts: { universities: number; provinces: number }) {
  return text
    .replace("{universities}", String(counts.universities))
    .replace("{provinces}", String(counts.provinces));
}
