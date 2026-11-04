import { LINKEDIN_FEED_ID, LINKEDIN_URL } from "@/lib/home-content";
import { getLinkedInPosts } from "@/lib/linkedin-feed";
import { LinkedInIcon } from "@/components/icons/linkedin";
import { LinkedInPosts } from "./linkedin-posts";

export function FollowLink() {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#0A66C2] transition hover:text-navy"
    >
      <LinkedInIcon className="h-4 w-4" />
      Seguir a SSBA en LinkedIn →
    </a>
  );
}

/**
 * Últimas publicaciones de la página de SSBA en LinkedIn. Se leen en el
 * servidor (lib/linkedin-feed.ts) y se pintan como tarjetas propias: sin
 * scripts ni cookies de terceros, por eso se ven nada más entrar.
 */
export async function LinkedInFeed({ initial = 4 }: { initial?: number }) {
  const posts = await getLinkedInPosts(LINKEDIN_FEED_ID);

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
        <p className="text-sm text-slate-600">
          Sigue la actualidad de la asociación en nuestra página de LinkedIn.
        </p>
        <div className="mt-3">
          <FollowLink />
        </div>
      </div>
    );
  }

  return (
    <div>
      <LinkedInPosts posts={posts} initial={initial} />
      <div className="mt-6">
        <FollowLink />
      </div>
    </div>
  );
}
