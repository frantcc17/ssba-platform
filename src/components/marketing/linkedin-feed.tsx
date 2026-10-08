import { linkedinPosts } from "@/lib/home-content";
import { LinkedInIcon } from "@/components/icons/linkedin";

/** Publicaciones de LinkedIn de SSBA, mostradas con el estilo visual de LinkedIn. */
export function LinkedInFeed() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {linkedinPosts.map((post) => (
        <article
          key={post.text}
          className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] font-display text-sm font-bold text-white">
              SS
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-navy">SSBA</p>
              <p className="font-mono text-[11px] text-slate-400">{post.date} · LinkedIn</p>
            </div>
            <LinkedInIcon className="ml-auto h-5 w-5 text-[#0A66C2]" />
          </div>

          <p className="mt-4 flex-1 text-sm text-slate-600">{post.text}</p>

          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 border-t border-slate-100 pt-3 font-mono text-xs uppercase tracking-wider text-[#0A66C2] transition hover:text-navy"
          >
            Ver en LinkedIn →
          </a>
        </article>
      ))}
    </div>
  );
}
