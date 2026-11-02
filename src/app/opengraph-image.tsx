import { siteConfig } from "@/config/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = siteConfig.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Aprende · Construye · Conecta",
    title: siteConfig.title,
    subtitle: siteConfig.description,
  });
}
