import { Hero } from "@/components/marketing/hero";
import { AboutIntro } from "@/components/marketing/about-intro";
import { Metrics } from "@/components/marketing/metrics";
import { Paths } from "@/components/marketing/paths";
import { ChaptersMap } from "@/components/marketing/chapters-map";
import { Partners } from "@/components/marketing/partners";
import { News } from "@/components/marketing/news";
import { CtaBand } from "@/components/marketing/cta";
import { Testimonials } from "@/components/marketing/testimonials";

// Las novedades marcan "Próximamente" según la fecha actual: se regenera una vez al día.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />          {/* 01 · Hero + 3 caminos */}
      <AboutIntro />    {/* 02 · Qué es / Por qué unirse */}
      <Metrics />       {/* 03 · What has SSBA achieved? */}
      <Paths />         {/* 04 · LEARN / BUILD / CONNECT */}
      <Testimonials />  {/* 04b · Testimonios (solo si hay) */}
      <ChaptersMap />   {/* 05 · Chapters */}
      <Partners />      {/* 06 · Ecosistema */}
      <News />          {/* 07 · Novedades */}
      <CtaBand />       {/* 08 · CTA final */}
    </>
  );
}
