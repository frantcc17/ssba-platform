import { PageHeader } from "@/components/marketing/page-header";
import { ProseSection } from "@/components/marketing/prose-section";
import { LinkedInFeed } from "@/components/marketing/linkedin-feed";
import { NewsGrid } from "@/components/marketing/news";

// "Próximamente" depende de la fecha actual: se regenera una vez al día.
export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="SOBRE SSBA · BLOG" title="Blog & Noticias"
        intro="Novedades, eventos y publicaciones de la comunidad." />
      <ProseSection>
        <NewsGrid />
      </ProseSection>
      <ProseSection title="Últimas noticias en LinkedIn">
        <LinkedInFeed />
      </ProseSection>
    </>
  );
}
