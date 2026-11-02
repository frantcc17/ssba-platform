import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { PartnersDirectory } from "@/components/marketing/partners-directory";

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="SOBRE SSBA · PARTNERS" title="Partners"
        intro="Un modelo de ecosistema: cada partner aporta algo distinto y accede a talento, universidad, research, eventos y marca. Pulsa un logo para ver su ficha." />
      <ProseSection><PartnersDirectory /></ProseSection>
    </>
  );
}
