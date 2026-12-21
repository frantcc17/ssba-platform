/**
 * Datos estructurados (schema.org en JSON-LD) para buscadores: la asociación
 * como organización y las charlas de los chapters como eventos. Google los usa
 * para el panel de la organización y para mostrar eventos en los resultados.
 */
import { siteConfig } from "@/config/site";
import { INSTAGRAM_URL, LINKEDIN_URL } from "./home-content";
import { findUniversity } from "./universities";

const base = siteConfig.url.replace(/\/$/, "");
const ORG_ID = `${base}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.title,
    alternateName: siteConfig.name,
    url: base,
    logo: `${base}/logo.png`,
    description: siteConfig.description,
    nonprofitStatus: "NonprofitType",
    areaServed: { "@type": "Country", name: "España" },
    sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
    ...(siteConfig.contactEmail
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "general",
            email: siteConfig.contactEmail,
            availableLanguage: ["es", "en"],
          },
        }
      : {}),
  };
}

type TalkLike = {
  id: string;
  title: string;
  university: string;
  subjects?: string | null;
  scheduledAt: Date | null;
  link: string | null;
};

/**
 * Charlas con fecha → Event. Las que no tienen día no se publican: Google
 * exige `startDate`.
 */
export function talkEventsJsonLd(talks: TalkLike[]) {
  const events = talks
    .filter((t) => t.scheduledAt)
    .map((t) => {
      const uni = findUniversity(t.university);
      return {
        "@type": "Event",
        name: t.title,
        startDate: t.scheduledAt!.toISOString().slice(0, 10),
        eventStatus: "https://schema.org/EventScheduled",
        ...(t.subjects ? { description: t.subjects } : {}),
        location: {
          "@type": "Place",
          name: uni?.name ?? t.university,
          address: {
            "@type": "PostalAddress",
            ...(uni ? { addressRegion: uni.province } : {}),
            addressCountry: "ES",
          },
        },
        organizer: { "@id": ORG_ID },
        ...(t.link ? { url: t.link } : {}),
        isAccessibleForFree: true,
      };
    });
  return events.length > 0 ? { "@context": "https://schema.org", "@graph": events } : null;
}

/** Serializa para <script type="application/ld+json"> sin permitir cerrar la etiqueta. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
