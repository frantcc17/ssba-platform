import { Hero } from "@/components/marketing/hero";
import { AboutIntro } from "@/components/marketing/about-intro";
import { Metrics } from "@/components/marketing/metrics";
import { Paths } from "@/components/marketing/paths";
import { Partners } from "@/components/marketing/partners";
import { Timeline } from "@/components/marketing/timeline";
import { CtaBand } from "@/components/marketing/cta";
import { Testimonials } from "@/components/marketing/testimonials";
import { Gallery } from "@/components/marketing/gallery";
import { AzulejoDivider } from "@/components/marketing/azulejo-divider";
import { LatestNews } from "@/components/marketing/latest-news";
import { NextEvent } from "@/components/marketing/next-event";

// Los contadores siguen a los miembros reales: como mucho 1 min de
// retraso (mismo valor que PRESENCE_REVALIDATE; Next exige un literal aquí).
export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <Hero />          {/* 01 · Hero: red de nodos sobre España + palabra rotativa */}
      <AboutIntro />    {/* 02 · Qué es / Por qué unirse */}
      <Metrics />       {/* 03 · ¿Qué ha conseguido SSBA? */}
      <NextEvent />     {/* Cuenta atrás al próximo evento (si hay fecha) */}
      <Paths />         {/* 04 · Aprende / Construye / Investiga */}
      <Gallery />       {/* 05 · Fotos de comunidad (solo si hay) */}
      <Testimonials />  {/* 06 · Testimonios (solo si hay) */}
      <AzulejoDivider />
      <LatestNews />    {/* 07 · Últimas noticias (LinkedIn) */}
      <Partners />      {/* 08 · Ecosistema (marquee) */}
      <AzulejoDivider />
      <Timeline />      {/* 09 · Hitos en línea de tiempo */}
      <CtaBand />       {/* 10 · CTA final */}
    </>
  );
}
