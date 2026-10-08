import Image from "next/image";
import Link from "next/link";

type Props = {
  /** "dark" para fondos oscuros (usa la versión clara del logo). */
  variant?: "light" | "dark";
  /** Alto en px. Ancho se calcula por proporción (ratio ~4.75:1). */
  height?: number;
  href?: string;
  priority?: boolean;
  className?: string;
};

const RATIO = 1017 / 214; // proporción del lockup recortado

export function Logo({
  variant = "light",
  height = 34,
  href = "/",
  priority,
  className,
}: Props) {
  const src = variant === "dark" ? "/logo-white.png" : "/logo.png";
  const width = Math.round(height * RATIO);
  const img = (
    <Image
      src={src}
      alt="SSBA · Spanish Students Blockchain Association"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
  return href ? (
    <Link href={href} aria-label="SSBA — inicio">
      {img}
    </Link>
  ) : (
    img
  );
}
