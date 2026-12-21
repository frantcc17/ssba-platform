/**
 * Un template se vuelve a montar en cada navegación (a diferencia del layout):
 * así cada página entra con una transición suave en vez de aparecer de golpe.
 */
export default function MarketingTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
