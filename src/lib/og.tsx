import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Tamaño estándar de las imágenes para compartir (Open Graph / X / LinkedIn / WhatsApp). */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

let logo: Promise<string> | null = null;
const logoDataUrl = () =>
  (logo ??= readFile(join(process.cwd(), "public/logo-white.png")).then(
    (b) => `data:image/png;base64,${b.toString("base64")}`,
  ));

/**
 * Imagen para compartir con la marca SSBA: fondo navy, logo, una etiqueta
 * («ACADEMY · MÓDULO 03»), el título de la página y una línea de apoyo.
 */
export async function ogImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  const src = await logoDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1f3a 0%, #102c52 60%, #15406e 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo admite <img> */}
        <img src={src} width={285} height={60} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 4,
              color: "#57d9e0",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: 30,
                lineHeight: 1.35,
                color: "rgba(255,255,255,0.78)",
                maxWidth: 960,
              }}
            >
              {subtitle.length > 140 ? `${subtitle.slice(0, 137)}…` : subtitle}
            </div>
          )}
        </div>
        <div style={{ display: "flex", height: 8, width: 160, borderRadius: 4, background: "#f5b83d" }} />
      </div>
    ),
    ogSize,
  );
}
