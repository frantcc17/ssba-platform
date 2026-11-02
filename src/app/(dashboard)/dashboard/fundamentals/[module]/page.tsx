import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/auth";
import { ModuleContent } from "@/components/academy/module-content";
import { getProgress } from "@/lib/progress";
import { modules, getModule } from "@/lib/academy";

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module } = await params;
  const m = getModule(module);
  return { title: m ? `${m.title} · Fundamentals` : "Módulo" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module } = await params;
  const m = getModule(module);
  if (!m) notFound();

  const session = await auth();
  const progress = await getProgress(session?.user?.email);
  const done = progress.moduleSlugs.has(m.slug);

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/dashboard/courses/fundamentals"
        className="font-mono text-xs text-slate-500 hover:text-blue"
      >
        ← Blockchain Fundamentals
      </Link>
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-cyan-600">
        Módulo {String(m.number).padStart(2, "0")}
      </p>
      <h1 className="mt-2 mb-8 font-display text-2xl font-bold text-navy sm:text-3xl">
        {m.title}
      </h1>

      <ModuleContent m={m} done={done} />
    </div>
  );
}
