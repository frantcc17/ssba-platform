import { provinces } from "./spain-geo";
import { universities } from "./universities";

/**
 * Red de nodos del hero: un nodo por provincia peninsular/balear, con las que
 * tienen estudiantes SSBA destacadas. Se calcula a partir de los datos reales
 * (universities.ts), así que al marcar `members: true` en una universidad su
 * provincia se enciende sola en el hero.
 */

export type NetNode = { name: string; x: number; y: number; member: boolean };
export type NetEdge = { a: NetNode; b: NetNode };

const memberProvinces = new Set(universities.filter((u) => u.members).map((u) => u.province));

/** Sin Canarias: el hero muestra la silueta de la península y Baleares. */
export const heroProvinces = provinces.filter((p) => !p.canary);

export const nodes: NetNode[] = heroProvinces.map((p) => ({
  name: p.name,
  x: p.cx,
  y: p.cy,
  member: memberProvinces.has(p.name),
}));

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

export const memberNodes = nodes.filter((n) => n.member);

/** Malla tenue de fondo entre todas las provincias. */
export const meshEdges = knn(nodes, 2);

/** Conexiones destacadas entre las provincias con presencia SSBA, de oeste a este. */
export const memberEdges = knn(memberNodes, 2).sort(
  (e, f) => Math.min(e.a.x, e.b.x) - Math.min(f.a.x, f.b.x),
);

/** Encuadre del mapa: caja de las provincias con un pequeño margen. */
export const heroViewBox = (() => {
  const xs = nodes.map((n) => n.x);
  const ys = nodes.map((n) => n.y);
  const pad = 60;
  const x = Math.max(0, Math.min(...xs) - pad);
  const y = Math.max(0, Math.min(...ys) - pad);
  return `${x} ${y} ${Math.max(...xs) + pad - x} ${Math.max(...ys) + pad - y}`;
})();
