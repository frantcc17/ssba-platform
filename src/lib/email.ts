import "server-only";
import { siteConfig } from "@/config/site";

/**
 * Envío de emails transaccionales con Resend (API REST, sin dependencias).
 *
 * Variables de entorno:
 *  - RESEND_API_KEY: clave de API de Resend.
 *  - EMAIL_FROM: remitente, con un dominio verificado en Resend,
 *    p. ej. "SSBA <no-reply@spanish-students-blockchain-association.com>".
 *
 * Sin RESEND_API_KEY (desarrollo local) no se envía nada: el email se
 * muestra en la consola del servidor para poder seguir el enlace.
 */
export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  text: string,
  replyTo?: string,
) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? "SSBA <onboarding@resend.dev>";

  if (!key) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("RESEND_API_KEY no está configurada.");
    }
    console.info(`\n[email · modo desarrollo] Para: ${to}\nAsunto: ${subject}\n\n${text}\n`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html, text, ...(replyTo && { reply_to: replyTo }) }),
  });
  if (!res.ok) {
    // No incluir el cuerpo de la petición en el error: lleva el enlace con el token.
    throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
  }
}

/** URL absoluta a partir de la URL configurada (nunca de la cabecera Host, que la controla el cliente). */
export function absoluteUrl(path: string) {
  return `${siteConfig.url.replace(/\/$/, "")}${path}`;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plantilla sencilla: título, párrafo, botón y aviso final. */
function layout(opts: { title: string; body: string; cta: string; url: string; footer: string }) {
  const html = `<!doctype html>
<html lang="es"><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0d1b36">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;padding:32px">
        <tr><td style="font-size:13px;letter-spacing:2px;color:#0891b2;font-family:monospace">SSBA</td></tr>
        <tr><td style="padding-top:12px;font-size:22px;font-weight:bold">${escapeHtml(opts.title)}</td></tr>
        <tr><td style="padding-top:12px;font-size:15px;line-height:1.5;color:#334155">${escapeHtml(opts.body)}</td></tr>
        <tr><td style="padding-top:24px">
          <a href="${escapeHtml(opts.url)}" style="display:inline-block;background:#ffb020;color:#0d1b36;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:8px">${escapeHtml(opts.cta)}</a>
        </td></tr>
        <tr><td style="padding-top:24px;font-size:12px;line-height:1.5;color:#94a3b8">
          ${escapeHtml(opts.footer)}<br>Si el botón no funciona, copia este enlace:<br>
          <span style="word-break:break-all">${escapeHtml(opts.url)}</span>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
  const text = `${opts.title}\n\n${opts.body}\n\n${opts.cta}: ${opts.url}\n\n${opts.footer}`;
  return { html, text };
}

export async function sendVerificationEmail(to: string, name: string | null, url: string) {
  const { html, text } = layout({
    title: `¡Bienvenido/a a SSBA${name ? `, ${name}` : ""}!`,
    body: "Confirma tu email para activar tu cuenta y tu SSBA Passport.",
    cta: "Confirmar mi email",
    url,
    footer: "El enlace caduca en 24 horas. Si no te has registrado en SSBA, ignora este mensaje.",
  });
  await sendEmail(to, "Confirma tu email · SSBA", html, text);
}

/** Aviso al equipo de una solicitud de los formularios (chapter / empresa). */
export async function sendLeadNotification(
  to: string,
  lead: { kind: "chapter" | "company"; name: string; email: string; organization: string; message: string },
) {
  const label = lead.kind === "chapter" ? "Nuevo chapter" : "Empresa interesada";
  const rows: [string, string][] = [
    ["Nombre", lead.name],
    ["Email", lead.email],
    [lead.kind === "chapter" ? "Universidad" : "Empresa", lead.organization],
    ["Mensaje", lead.message],
  ];
  const html = `<!doctype html><html lang="es"><body style="font-family:Arial,Helvetica,sans-serif;color:#0d1b36">
  <h2>${escapeHtml(label)} · ${escapeHtml(lead.organization)}</h2>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#64748b;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
  <p style="color:#64748b;font-size:12px">Responde directamente a este email para contestar a ${escapeHtml(lead.name)}.</p>
</body></html>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  await sendEmail(to, `${label}: ${lead.organization}`, html, text, lead.email);
}

export async function sendPasswordResetEmail(to: string, url: string) {
  const { html, text } = layout({
    title: "Restablece tu contraseña",
    body: "Hemos recibido una solicitud para cambiar la contraseña de tu cuenta SSBA.",
    cta: "Elegir nueva contraseña",
    url,
    footer:
      "El enlace caduca en 1 hora y solo se puede usar una vez. Si no lo has pedido tú, ignora este mensaje: tu contraseña no cambiará.",
  });
  await sendEmail(to, "Restablece tu contraseña · SSBA", html, text);
}
