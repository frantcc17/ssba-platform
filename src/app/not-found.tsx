import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-cyan-600">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">
        Esta página no existe
      </h1>
      <Link href="/" className="mt-6 text-blue underline">
        Volver al inicio
      </Link>
    </main>
  );
}
