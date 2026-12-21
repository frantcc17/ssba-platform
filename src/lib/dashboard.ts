export type OnboardingStep = {
  title: string;
  description: string;
  href: string;
  points: number;
  done: boolean;
  /** Se abre en una pestaña nueva (sale de la web, p. ej. WhatsApp). */
  external?: boolean;
};

/**
 * Primeros pasos de un miembro recién registrado, con el estado `done`
 * calculado a partir de datos reales (perfil, progreso, RSVPs) — no fijo.
 * Ver `getOnboardingSteps` en `src/app/(dashboard)/dashboard/page.tsx`.
 */
export function buildOnboardingSteps(ctx: {
  profileComplete: boolean;
  hasUniversity: boolean;
  startedFundamentals: boolean;
  hasEventRsvp: boolean;
  joinedCommunity: boolean;
  /** Próximo evento con fecha, para concretar el paso "Apúntate a un evento". */
  nextEvent?: { title: string; when: string };
}): OnboardingStep[] {
  return [
    {
      title: "Crea tu cuenta",
      description: "Regístrate con tu email.",
      href: "/dashboard",
      points: 0,
      done: true, // si ves esta pantalla, ya la has creado
    },
    {
      title: "Únete al grupo de WhatsApp",
      description: "Donde se mueve la comunidad: avisos, eventos y gente de tu chapter.",
      href: "/dashboard/join-whatsapp",
      points: 0,
      done: ctx.joinedCommunity,
      external: true,
    },
    {
      title: "Completa tu perfil",
      description: "Pon un nickname y una foto.",
      href: "/dashboard/profile",
      points: 5,
      done: ctx.profileComplete,
    },
    {
      title: "Indica tu universidad",
      description: "Así te vinculamos a tu chapter.",
      href: "/dashboard/profile",
      points: 15,
      done: ctx.hasUniversity,
    },
    {
      title: "Empieza Blockchain Fundamentals",
      description: "Módulo 1 · Money & Bitcoin.",
      href: "/dashboard/fundamentals/money-bitcoin",
      points: 10,
      done: ctx.startedFundamentals,
    },
    {
      title: "Apúntate a un evento",
      description: ctx.nextEvent
        ? `Próximo: ${ctx.nextEvent.title} · ${ctx.nextEvent.when}.`
        : "Marca que te interesa el próximo de la lista.",
      href: "/dashboard/events",
      points: 25,
      done: ctx.hasEventRsvp,
    },
  ];
}

export const quickStart = [
  { title: "Continúa aprendiendo", body: "Retoma Blockchain Fundamentals donde lo dejaste.", cta: "Ir a Academy", href: "/academy" },
  { title: "Únete a un chapter", body: "Encuentra tu universidad en el mapa.", cta: "Ver chapters", href: "/chapters" },
  { title: "Explora oportunidades", body: "Prácticas y ofertas para miembros.", cta: "Ver oportunidades", href: "/dashboard/opportunities" },
  { title: "Próximos eventos", body: "No te pierdas el próximo evento SSBA.", cta: "Ver eventos", href: "/dashboard/events" },
] as const;
