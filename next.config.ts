import type { NextConfig } from "next";
import path from "node:path";

/** Cabeceras de seguridad básicas. Falta una CSP a medida (pendiente). */
const securityHeaders = [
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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
