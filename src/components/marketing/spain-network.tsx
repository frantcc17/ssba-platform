import { heroProvinces, heroViewBox, type HeroNetwork } from "@/lib/hero-network";

/**
 * Silueta de España como red blockchain: provincias en contorno, malla tenue
 * entre todas y, encima, las provincias con estudiantes SSBA que se encienden
 * una tras otra y se conectan. Todo es SVG estático + CSS (sin JavaScript):
 * se pinta en el servidor y las animaciones respetan prefers-reduced-motion.
 */
export function SpainNetwork({ net, className }: { net: HeroNetwork; className?: string }) {
  const { nodes, memberNodes, meshEdges, memberEdges } = net;
  const step = 0.28; // segundos entre provincias encendidas
  const order = new Map(memberNodes.map((n, i) => [n.name, i]));

  return (
    <svg
      viewBox={heroViewBox}
      className={className}
      role="img"
      aria-label={`Mapa de España con las ${memberNodes.length} provincias donde ya hay estudiantes SSBA, conectadas como una red`}
    >
      <defs>
        <radialGradient id="node-glow">
          <stop offset="0%" stopColor="#ff6a45" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff6a45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="link" x1="0" x2="1">
          <stop offset="0%" stopColor="#ff6a45" />
          <stop offset="100%" stopColor="#a48bff" />
        </linearGradient>
      </defs>

      {/* Contorno de las provincias */}
      <g fill="#ffffff" fillOpacity="0.025" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1">
        {heroProvinces.map((p) => (
          <path key={p.code} d={p.d} />
        ))}
      </g>

      {/* Malla de fondo */}
      <g stroke="#57d9e0" strokeOpacity="0.16" strokeWidth="1">
        {meshEdges.map((e, i) => (
          <line key={i} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} />
        ))}
      </g>
      <g fill="#57d9e0" fillOpacity="0.45">
        {nodes
          .filter((n) => !n.member)
          .map((n) => (
            <circle key={n.name} cx={n.x} cy={n.y} r="2.6" />
          ))}
      </g>

      {/* Conexiones entre provincias SSBA: se dibujan y luego circulan "paquetes" */}
      <g stroke="url(#link)" strokeWidth="2" strokeLinecap="round" fill="none">
        {memberEdges.map((e, i) => {
          const delay = `${0.4 + i * 0.18}s`;
          return (
            <g key={i}>
              <line
                x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y}
                pathLength={1}
                strokeOpacity="0.55"
                className="net-line"
                style={{ animationDelay: delay }}
              />
              <line
                x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y}
                pathLength={1}
                strokeWidth="3.5"
                stroke="#ffffff"
                className="net-packet"
                style={{ animationDelay: `${1.6 + i * 0.37}s` }}
              />
            </g>
          );
        })}
      </g>

      {/* Provincias con estudiantes SSBA */}
      {memberNodes.map((n) => {
        const delay = `${(order.get(n.name) ?? 0) * step}s`;
        return (
          <g key={n.name}>
            <circle cx={n.x} cy={n.y} r="18" fill="url(#node-glow)" className="net-node" style={{ animationDelay: delay }} />
            <circle
              cx={n.x} cy={n.y} r="7" fill="none" stroke="#ff6a45" strokeWidth="1.5"
              className="net-halo" style={{ animationDelay: delay }}
            />
            <circle cx={n.x} cy={n.y} r="5.5" fill="#ff6a45" className="net-node" style={{ animationDelay: delay }}>
              <title>{n.name}</title>
            </circle>
            <circle cx={n.x} cy={n.y} r="2" fill="#fff" className="net-node" style={{ animationDelay: delay }} />
          </g>
        );
      })}
    </svg>
  );
}
