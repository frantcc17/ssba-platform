export const siteConfig = {
  name: "SSBA",
  title: "Spanish Students Blockchain Association",
  description:
    "La puerta de entrada al blockchain para estudiantes universitarios en España. Aprende, construye y conecta.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://www.spanish-students-blockchain-association.com",
  dashboardUrl: "/dashboard",
  /**
   * Email de contacto y de privacidad (variable NEXT_PUBLIC_CONTACT_EMAIL en
   * Vercel). También recibe los formularios de chapters y empresas. Se graba
   * al compilar: tras cambiarlo hay que redesplegar.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  /** Grupo de WhatsApp de la comunidad (solo se muestra a miembros, en el panel). */
  whatsappUrl: "https://chat.whatsapp.com/Kb7ccdhztTLJwXGUsUoYvd",
} as const;

/** Texto del email de contacto para mostrar, aunque aún no esté configurado. */
export const contactEmailLabel =
  siteConfig.contactEmail ?? "el email de contacto de la asociación (pendiente de publicar)";

export type SiteConfig = typeof siteConfig;
