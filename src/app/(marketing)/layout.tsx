import { SessionProvider } from "@/components/providers/session-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Toaster } from "@/components/ui/toast";
import { RevealObserver } from "@/components/layout/reveal-observer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <SiteHeader />
      <main className="min-h-screen">{children}</main>
      <SiteFooter />
      <RevealObserver />
      <Toaster />
    </SessionProvider>
  );
}
