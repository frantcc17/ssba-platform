"use client";

import Image from "next/image";
import { useState } from "react";
import type { LinkedInPost } from "@/lib/linkedin-feed";

const fmt = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Madrid" });

function PostCard({ post }: { post: LinkedInPost }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-[#0A66C2] hover:shadow-lg"
    >
      {post.image && (
        <div className="relative aspect-[4/3] bg-slate-100">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {fmt.format(new Date(post.date))}
        </p>
        <p className={`mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-700 ${post.image ? "line-clamp-4" : "line-clamp-[10]"}`}>
          {post.text}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
          <span>
            👍 {post.likes} · 💬 {post.comments}
          </span>
          <span className="text-[#0A66C2] transition group-hover:translate-x-0.5">Ver en LinkedIn →</span>
        </div>
      </div>
    </a>
  );
}

/** Rejilla de publicaciones: las `initial` más recientes y el resto al pulsar «Ver más». */
export function LinkedInPosts({ posts, initial }: { posts: LinkedInPost[]; initial: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? posts : posts.slice(0, initial);
  const hidden = posts.length - initial;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
      {hidden > 0 && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-navy transition hover:border-[#0A66C2] hover:text-[#0A66C2]"
          >
            {all ? "Ver menos" : `Ver más publicaciones (${hidden})`}
          </button>
        </div>
      )}
    </>
  );
}
