/** Une clases condicionalmente (versión mínima; sustituible por clsx + tailwind-merge). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
