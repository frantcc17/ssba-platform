import { PageHeader } from "@/components/marketing/page-header";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { ProseSection } from "@/components/marketing/prose-section";

const tiers = [
  { title: "Education Partner", text: "Aporta contenido y formación." },
  { title: "Industry Partner", text: "Empresas del sector." },
  { title: "Protocol Partner", text: "Protocolos del ecosistema." },
  { title: "Research Partner", text: "Universidades y think tanks." },
  { title: "Institutional Partner", text: "Asociaciones y organismos." },
  { title: "Technology Partner", text: "Empresas tecnológicas." },
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="ABOUT · PARTNERS" title="Partners"
        intro="Un modelo de ecosistema: cada partner aporta algo distinto y accede a talento, universidad, research, eventos y marca." />
      <ProseSection><FeatureGrid columns={3} features={tiers} /></ProseSection>
    </>
  );
}
