import { provinces } from "./spain-geo";

/**
 * Red de nodos del hero: un nodo por provincia peninsular/balear, con las que
 * tienen estudiantes SSBA destacadas. Las provincias encendidas llegan de
 * `getPresence` (miembros reales), así que una universidad nueva enciende
 * su provincia sola.
 */

export type NetNode = { name: string; x: number; y: number; member: boolean };
export type NetEdge = { a: NetNode; b: NetNode };

/** Sin Canarias: el hero muestra la silueta de la península y Baleares. */
export const heroProvinces = provinces.filter((p) => !p.canary);


const dist = (a: NetNode, b: NetNode) => Math.hypot(a.x - b.x, a.y - b.y);

/** Une cada nodo con sus `k` vecinos más cercanos del conjunto (sin duplicados). */
function knn(set: NetNode[], k: number): NetEdge[] {
  const seen = new Set<string>();
  const edges: NetEdge[] = [];
  for (const a of set) {
    const nearest = set
      .filter((b) => b !== a)
      .sort((p, q) => dist(a, p) - dist(a, q))
      .slice(0, k);
    for (const b of nearest) {
      const key = [a.name, b.name].sort().join("|");
      if (!seen.has(key)) {
        seen.add(key);
        edges.push({ a, b });
      }
    }
  }
  return edges;
}

/** Encuadre del mapa: caja de las provincias con un pequeño margen. */
export const heroViewBox = (() => {
  const xs = heroProvinces.map((p) => p.cx);
  const ys = heroProvinces.map((p) => p.cy);
  const pad = 60;
  const x = Math.max(0, Math.min(...xs) - pad);
  const y = Math.max(0, Math.min(...ys) - pad);
  return `${x} ${y} ${Math.max(...xs) + pad - x} ${Math.max(...ys) + pad - y}`;
})();

/** Red completa con las provincias `memberProvinces` encendidas. */
export function buildHeroNetwork(memberProvinces: Set<string>) {
  const nodes: NetNode[] = heroProvinces.map((p) => ({
    name: p.name,
    x: p.cx,
    y: p.cy,
    member: memberProvinces.has(p.name),
  }));
  const memberNodes = nodes.filter((n) => n.member);
  return {
    nodes,
    memberNodes,
    /** Malla tenue de fondo entre todas las provincias. */
    meshEdges: knn(nodes, 2),
    /** Conexiones destacadas entre las provincias con presencia SSBA, de oeste a este. */
    memberEdges: knn(memberNodes, 2).sort(
      (e, f) => Math.min(e.a.x, e.b.x) - Math.min(f.a.x, f.b.x),
    ),
  };
}

export type HeroNetwork = ReturnType<typeof buildHeroNetwork>;
