import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 font-mono text-xs text-slate-600",
        className,
      )}
    >
      {children}
    </span>
  );
}
