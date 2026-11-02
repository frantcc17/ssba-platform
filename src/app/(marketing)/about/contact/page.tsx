import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { Button } from "@/components/ui";
import { contactEmailLabel, siteConfig } from "@/config/site";
import { LINKEDIN_URL } from "@/lib/home-content";

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="SOBRE SSBA · CONTACTO" title="Contacto"
        intro="¿Quieres colaborar, patrocinar o traer SSBA a tu universidad? Hablemos." />
      <ProseSection>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="font-display text-lg text-navy">Traer SSBA a tu universidad</h2>
            <p className="mt-1 text-sm text-slate-600">Monta el chapter de tu campus con nuestro apoyo.</p>
            <Button href="/chapters/start" variant="ghost" className="mt-4">Crear un chapter →</Button>
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="font-display text-lg text-navy">Empresas y patrocinio</h2>
            <p className="mt-1 text-sm text-slate-600">Prácticas, retos de Labs, hackathons y mentoría.</p>
            <Button href="/talent/companies" variant="ghost" className="mt-4">Colaborar con SSBA →</Button>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 p-6">
          <p className="text-slate-600">
            Email:{" "}
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className="font-mono text-blue">
                {siteConfig.contactEmail}
              </a>
            ) : (
              <span className="text-slate-500">{contactEmailLabel}</span>
            )}
          </p>
          <p className="mt-2 text-slate-600">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue transition hover:text-navy"
            >
              LinkedIn de SSBA →
            </a>
          </p>
        </div>
      </ProseSection>
    </>
  );
}
