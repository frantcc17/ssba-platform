import { getUniversityBySlug } from "@/lib/universities";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Chapter de SSBA";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const uni = getUniversityBySlug((await params).slug);
  return ogImage({
    eyebrow: uni ? `Chapter · ${uni.province}` : "Chapters",
    title: uni ? `SSBA ${uni.short}` : "Chapters SSBA",
    subtitle: uni?.name,
  });
}
