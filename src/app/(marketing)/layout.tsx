import { SessionProvider } from "@/components/providers/session-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Toaster } from "@/components/ui/toast";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { InteractionLayer } from "@/components/layout/interaction-layer";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd } from "@/lib/structured-data";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <JsonLd data={organizationJsonLd()} />
      <SiteHeader />
      <main className="min-h-screen">{children}</main>
      <SiteFooter />
      <RevealObserver />
      <InteractionLayer />
      <Toaster />
    </SessionProvider>
  );
}
