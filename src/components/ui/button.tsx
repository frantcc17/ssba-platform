import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "amber" | "accent" | "ghost" | "ghost-dark";

const styles: Record<Variant, string> = {
  primary: "bg-blue text-white hover:opacity-90",
  amber: "bg-amber text-navy hover:opacity-90",
  /** CTA principal de la web pública (bermellón). */
  accent: "bg-vermilion text-white shadow-lg shadow-vermilion/25 hover:bg-[#b8331a]",
  ghost: "border border-slate-300 text-navy hover:bg-slate-50",
  /** Botón secundario sobre fondos oscuros. */
  "ghost-dark": "border border-white/25 text-white hover:bg-white/10",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-11 items-center gap-1.5 rounded-lg px-5 text-sm font-medium transition duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
