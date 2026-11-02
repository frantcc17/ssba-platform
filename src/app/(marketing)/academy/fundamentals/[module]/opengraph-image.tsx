import { getModule, modules } from "@/lib/academy";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Módulo de SSBA Academy";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.slug }));
}

export default async function Image({ params }: { params: Promise<{ module: string }> }) {
  const m = getModule((await params).module);
  return ogImage({
    eyebrow: m ? `Academy · Módulo ${String(m.number).padStart(2, "0")}` : "SSBA Academy",
    title: m?.title ?? "Blockchain Fundamentals",
    subtitle: m?.summary,
  });
}
