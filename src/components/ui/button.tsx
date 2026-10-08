import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "amber" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-blue text-white hover:opacity-90",
  amber: "bg-amber text-navy hover:opacity-90",
  ghost: "border border-slate-300 text-navy hover:bg-slate-50",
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
        "inline-flex h-11 items-center rounded-lg px-5 text-sm font-medium transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
