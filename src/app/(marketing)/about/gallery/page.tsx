import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { EventGallery } from "@/components/marketing/event-gallery";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Fotos de los eventos que organiza SSBA y de las citas del ecosistema blockchain a las que acudimos como delegación.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="SOBRE SSBA · GALERÍA"
        title="Galería"
        intro="Los eventos que organizamos y aquellos a los que vamos como delegación, contados en fotos."
      />
      <div className="mx-auto max-w-6xl px-6 py-14">
        <EventGallery />
      </div>
    </>
  );
}
