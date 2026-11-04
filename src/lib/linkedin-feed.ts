/**
 * Publicaciones de la página de SSBA en LinkedIn, leídas en el servidor del
 * JSON público con el que SociableKIT alimenta su widget. Así no se carga
 * ningún script ni iframe de terceros en el navegador del visitante (ni sus
 * cookies): las imágenes también se sirven desde nuestro dominio (next/image).
 */
export const feedUrl = (id: string) => `https://data.accentapi.com/feed/${encodeURIComponent(id)}.json`;

export type LinkedInPost = {
  id: string;
  /** ISO 8601. */
  date: string;
  text: string;
  image: string | null;
  url: string;
  likes: number;
  comments: number;
};

const LINKEDIN_POST = /^https:\/\/www\.linkedin\.com\//;
const IMAGE_HOSTS = /^https:\/\/(data-image\.sociablekit\.com|media\.licdn\.com)\//;

function str(v: unknown) {
  return typeof v === "string" ? v : "";
}

/** "2026-11-02 16:39:02" (UTC) → ISO. */
function toIso(v: string) {
  const d = new Date(`${v.replace(" ", "T")}Z`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/** Convierte el JSON del feed en publicaciones limpias, de la más reciente a la más antigua. */
export function parseFeed(json: unknown): LinkedInPost[] {
  const posts = (json as { posts?: unknown })?.posts;
  if (!Array.isArray(posts)) return [];
  const out: LinkedInPost[] = [];
  for (const p of posts as Record<string, unknown>[]) {
    const url = str(p.post_url);
    const date = toIso(str(p.post_date_time));
    const text = str(p.raw_text || p.description_raw).trim();
    if (!LINKEDIN_POST.test(url) || !date || !text) continue;
    const candidates = [
      ...(Array.isArray(p.image_urls) ? p.image_urls : []),
      p.thumbnail_url,
      p.thumbnail,
    ].map(str);
    out.push({
      id: str(p.id) || url,
      date,
      text,
      image: candidates.find((u) => IMAGE_HOSTS.test(u)) ?? null,
      url,
      likes: Number(p.likes_count) || 0,
      comments: Number(p.comments_count) || 0,
    });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

/** Publicaciones del feed (cacheadas 1 h). Vacío si el servicio no responde. */
export async function getLinkedInPosts(id: string): Promise<LinkedInPost[]> {
  try {
    const res = await fetch(feedUrl(id), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    return parseFeed(await res.json());
  } catch (err) {
    console.error("No se pudo leer el feed de LinkedIn:", err);
    return [];
  }
}
