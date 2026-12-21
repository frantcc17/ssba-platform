import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} · ${siteConfig.title}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  // La imagen la ponen los opengraph-image.tsx (general y por módulo, itinerario y chapter).
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: siteConfig.title,
  },
  twitter: { card: "summary_large_image" },
};

/** Color de la barra del navegador en móvil (navy de marca). */
export const viewport: Viewport = {
  themeColor: "#0d1b36",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-white text-navy antialiased">
        {children}
        {/* Vercel Web Analytics: sin cookies ni datos personales (ver /legal/cookies).
            Solo en Vercel; hay que activarlo en el proyecto (pestaña Analytics). */}
        {process.env.VERCEL === "1" && (
          <>
            <Script id="vercel-analytics" strategy="afterInteractive">
              {"window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };"}
            </Script>
            <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        )}
      </body>
    </html>
  );
}
