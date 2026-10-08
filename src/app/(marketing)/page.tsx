import { Hero } from "@/components/marketing/hero";
import { AboutIntro } from "@/components/marketing/about-intro";
import { Metrics } from "@/components/marketing/metrics";
import { Paths } from "@/components/marketing/paths";
import { ChaptersMap } from "@/components/marketing/chapters-map";
import { Partners } from "@/components/marketing/partners";
import { Timeline } from "@/components/marketing/timeline";
import { CtaBand } from "@/components/marketing/cta";
import { Testimonials } from "@/components/marketing/testimonials";
import { Gallery } from "@/components/marketing/gallery";
import { AzulejoDivider } from "@/components/marketing/azulejo-divider";

// La línea de tiempo marca "Próximamente" según la fecha actual: se regenera una vez al día.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />          {/* 01 · Hero: red de nodos sobre España + palabra rotativa */}
      <AboutIntro />    {/* 02 · Qué es / Por qué unirse */}
      <Metrics />       {/* 03 · What has SSBA achieved? */}
      <Paths />         {/* 04 · LEARN / BUILD / RESEARCH */}
      <Gallery />       {/* 05 · Fotos de comunidad (solo si hay) */}
      <Testimonials />  {/* 06 · Testimonios (solo si hay) */}
      <AzulejoDivider />
      <ChaptersMap />   {/* 07 · Chapters */}
      <Partners />      {/* 08 · Ecosistema (marquee) */}
      <AzulejoDivider />
      <Timeline />      {/* 09 · Hitos en línea de tiempo */}
      <CtaBand />       {/* 10 · CTA final */}
    </>
  );
}
