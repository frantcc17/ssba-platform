import type { NextConfig } from "next";
import path from "node:path";

const isProd = process.env.NODE_ENV === "production";
/** En las previews de Vercel aparece su barra de comentarios (vercel.live). */
const isPreview = process.env.VERCEL_ENV === "preview";
const vercelLive = isPreview ? " https://vercel.live" : "";

/**
 * Política de seguridad del contenido (CSP): solo se carga lo de nuestro
 * dominio, salvo vídeos de YouTube/Vimeo e imágenes https (avatares, LinkedIn).
 * Scripts y estilos en línea siguen permitidos porque Next.js los necesita sin
 * nonce (un nonce haría dinámicas todas las páginas). Si se añade un servicio
 * externo (un widget, un formulario, otro vídeo), hay que darlo de alta aquí.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${vercelLive}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${isPreview ? " https://vercel.live wss://ws-us3.pusher.com" : ""}`,
  `frame-src https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com${vercelLive}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

/** Cabeceras de seguridad. */
const securityHeaders = [
  // En desarrollo no: Next usa eval y websockets para recargar en caliente.
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // No anunciar el framework en cada respuesta (ahorra una cabecera y es higiene básica).
  poweredByHeader: false,
  // Fija la raíz del workspace (hay un package-lock.json suelto en C:\Users\Fran).
  outputFileTracingRoot: path.join(__dirname),
  // Imágenes de las publicaciones de LinkedIn: se sirven desde nuestro dominio (sin cookies de terceros).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "data-image.sociablekit.com" },
      { protocol: "https", hostname: "media.licdn.com" },
    ],
  },
  // Páginas generales eliminadas: los enlaces antiguos llevan a su primera sección.
  async redirects() {
    return [
      { source: "/about", destination: "/about/governance", permanent: true },
      { source: "/build", destination: "/build/labs", permanent: true },
      { source: "/research", destination: "/research/divisions", permanent: true },
      { source: "/talent", destination: "/talent/students", permanent: true },
      { source: "/academy/fundamentals", destination: "/academy", permanent: true },
      { source: "/academy/tracks", destination: "/academy", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
