export function ProseSection({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section data-reveal className="mx-auto max-w-5xl px-6 py-14">
      {title && (
        <h2 className="mb-6 font-display text-2xl font-semibold text-navy">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
