import { getTrack, tracks } from "@/lib/academy";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Itinerario de SSBA Academy";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ track: string }> }) {
  const t = getTrack((await params).track);
  return ogImage({
    eyebrow: t ? `Academy · Itinerario · ${t.level}` : "SSBA Academy",
    title: t?.title ?? "Itinerarios",
    subtitle: t?.tagline,
  });
}
