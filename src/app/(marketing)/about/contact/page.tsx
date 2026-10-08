import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { LINKEDIN_URL } from "@/lib/home-content";

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="ABOUT · CONTACT" title="Contacto"
        intro="¿Quieres colaborar, patrocinar o traer SSBA a tu universidad? Hablemos." />
      <ProseSection>
        <div className="rounded-xl border border-slate-200 p-6">
          <p className="text-slate-600">Email: <span className="font-mono text-navy">hello@ssba.es</span></p>
          <p className="mt-2 text-slate-600">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue transition hover:text-navy"
            >
              LinkedIn
            </a>{" "}
            · Twitter/X · Instagram
          </p>
        </div>
      </ProseSection>
    </>
  );
}
