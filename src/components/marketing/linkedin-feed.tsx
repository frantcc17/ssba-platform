"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LINKEDIN_URL, linkedinPosts } from "@/lib/home-content";
import { LinkedInIcon } from "@/components/icons/linkedin";

/** Clave en localStorage con el consentimiento para las cookies de LinkedIn. */
const CONSENT_KEY = "ssba-consent-linkedin";
const EMBED_PREFIX = "https://www.linkedin.com/embed/feed/update/";

/** Solo se aceptan URLs de embed oficiales de LinkedIn (nada de iframes arbitrarios). */
const posts = linkedinPosts.filter((u) => u.startsWith(EMBED_PREFIX));

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "yes";
  } catch {
    return false;
  }
}

function writeConsent(value: boolean) {
  try {
    if (value) localStorage.setItem(CONSENT_KEY, "yes");
    else localStorage.removeItem(CONSENT_KEY);
  } catch {
    // Sin almacenamiento (modo privado...): el consentimiento dura solo esta visita.
  }
}

function FollowLink() {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#0A66C2] transition hover:text-navy"
    >
      <LinkedInIcon className="h-4 w-4" />
      Seguir a SSBA en LinkedIn →
    </a>
  );
}

/**
 * Publicaciones de la página de SSBA en LinkedIn. Los embeds de LinkedIn
 * instalan cookies de terceros, así que no se cargan hasta que el visitante
 * lo acepta (LSSI / RGPD); la elección se recuerda en su navegador.
 */
export function LinkedInFeed() {
  const [consent, setConsent] = useState(false);

  useEffect(() => setConsent(readConsent()), []);

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
        <p className="text-sm text-slate-600">
          Sigue la actualidad de la asociación en nuestra página de LinkedIn.
        </p>
        <div className="mt-3">
          <FollowLink />
        </div>
      </div>
    );
  }

  if (!consent) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
        <LinkedInIcon className="mx-auto h-8 w-8 text-[#0A66C2]" />
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
          Para ver aquí nuestras publicaciones, LinkedIn necesita cargar su contenido
          e instalar sus cookies. Más información en la{" "}
          <Link href="/legal/cookies" className="text-blue underline">política de cookies</Link>.
        </p>
        <button
          type="button"
          onClick={() => {
            writeConsent(true);
            setConsent(true);
          }}
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#0A66C2] px-4 text-sm font-medium text-white transition hover:opacity-90"
        >
          Mostrar publicaciones de LinkedIn
        </button>
        <div className="mt-3">
          <FollowLink />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((src) => (
          <iframe
            key={src}
            src={src}
            title="Publicación de SSBA en LinkedIn"
            loading="lazy"
            allowFullScreen
            className="h-[560px] w-full rounded-xl border border-slate-200 bg-white"
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <FollowLink />
        <button
          type="button"
          onClick={() => {
            writeConsent(false);
            setConsent(false);
          }}
          className="text-xs text-slate-400 underline transition hover:text-navy"
        >
          Dejar de mostrar contenido de LinkedIn
        </button>
      </div>
    </div>
  );
}
