"use server";

import { siteConfig } from "@/config/site";
import { prisma } from "@/lib/db";
import { sendLeadNotification } from "@/lib/email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Máximo de solicitudes por email al día (frena el spam sin captcha). */
const MAX_PER_DAY = 3;

export type LeadKind = "chapter" | "company";

/**
 * Formularios públicos de "Crear un chapter" y "Para empresas". Guarda la
 * solicitud y avisa por email al equipo (NEXT_PUBLIC_CONTACT_EMAIL).
 */
export async function submitLead(data: {
  kind: LeadKind;
  name: string;
  email: string;
  organization: string;
  message: string;
  acceptPrivacy: boolean;
  /** Campo trampa invisible: solo lo rellenan los bots. */
  website: string;
}) {
  if (data.kind !== "chapter" && data.kind !== "company") return { error: "Formulario no válido." };
  // A un bot le decimos que ha ido bien, pero no se guarda nada.
  if (data.website) return { ok: true as const };
  if (data.acceptPrivacy !== true) return { error: "Debes aceptar la política de privacidad." };

  const name = data.name.trim().slice(0, 80);
  const email = data.email.trim().toLowerCase().slice(0, 254);
  const organization = data.organization.trim().slice(0, 120);
  const message = data.message.trim().slice(0, 2000);
  if (!name || !organization || !message) return { error: "Rellena todos los campos." };
  if (!EMAIL_RE.test(email)) return { error: "El email no es válido." };

  const recent = await prisma.lead.count({
    where: { email, createdAt: { gt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
  });
  if (recent >= MAX_PER_DAY) {
    return { error: "Ya hemos recibido tus solicitudes de hoy. Te responderemos pronto." };
  }

  const lead = { kind: data.kind, name, email, organization, message };
  await prisma.lead.create({ data: lead });

  // Queda guardada aunque el aviso falle (o no haya email configurado todavía).
  if (siteConfig.contactEmail) {
    await sendLeadNotification(siteConfig.contactEmail, lead).catch((err) =>
      console.error("No se pudo enviar el aviso de la solicitud:", err),
    );
  } else {
    console.warn("Solicitud guardada sin aviso: falta NEXT_PUBLIC_CONTACT_EMAIL.");
  }
  return { ok: true as const };
}
