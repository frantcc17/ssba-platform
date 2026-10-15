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
import { getPresence } from "@/lib/presence";

// El mapa y los contadores siguen a los miembros reales: como mucho 5 min de
// retraso (mismo valor que PRESENCE_REVALIDATE; Next exige un literal aquí).
export const revalidate = 300;

export default async function HomePage() {
  const presence = await getPresence();
  return (
    <>
      <Hero />          {/* 01 · Hero: red de nodos sobre España + palabra rotativa */}
      <AboutIntro />    {/* 02 · Qué es / Por qué unirse */}
      <Metrics />       {/* 03 · What has SSBA achieved? */}
      <Paths />         {/* 04 · LEARN / BUILD / RESEARCH */}
      <Gallery />       {/* 05 · Fotos de comunidad (solo si hay) */}
      <Testimonials />  {/* 06 · Testimonios (solo si hay) */}
      <AzulejoDivider />
      <ChaptersMap present={presence.shorts} />   {/* 07 · Chapters */}
      <Partners />      {/* 08 · Ecosistema (marquee) */}
      <AzulejoDivider />
      <Timeline />      {/* 09 · Hitos en línea de tiempo */}
      <CtaBand />       {/* 10 · CTA final */}
    </>
  );
}
