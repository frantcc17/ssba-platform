import Link from "next/link";

export function EmptyState({
  title,
  body,
  cta,
  href,
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <h2 className="font-display text-lg text-navy">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">{body}</p>
      {cta && href && (
        <Link
          href={href}
          className="mt-5 inline-block rounded-lg bg-blue px-4 py-2 text-sm font-medium text-white"
        >
          {cta}
        </Link>
      )}
    </div>
  );
}
