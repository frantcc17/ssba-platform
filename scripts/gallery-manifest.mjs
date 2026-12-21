/**
 * Lista las fotos de cada álbum de la galería y las guarda en
 * src/lib/gallery-photos.json, para que la web sepa qué fotos hay sin leer el
 * disco en cada visita (en Vercel, public/ no está disponible en tiempo de
 * ejecución).
 *
 * Se ejecuta solo antes de `npm run dev` y de cada build. Para añadir fotos
 * basta con copiarlas en public/images/galeria/<slug-del-evento>/.
 */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public/images/galeria");
const out = join(root, "src/lib/gallery-photos.json");

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
// Orden natural: 2.jpg antes que 10.jpg.
const byName = (a, b) => a.localeCompare(b, "es", { numeric: true, sensitivity: "base" });

if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

const manifest = {};
for (const slug of readdirSync(dir).sort(byName)) {
  const albumDir = join(dir, slug);
  if (!statSync(albumDir).isDirectory()) continue;
  const files = readdirSync(albumDir).filter((f) => IMAGE.test(f)).sort(byName);
  if (files.length > 0) manifest[slug] = files;
}

writeFileSync(out, `${JSON.stringify(manifest, null, 2)}\n`);
const total = Object.values(manifest).reduce((n, f) => n + f.length, 0);
console.log(`Galería: ${total} fotos en ${Object.keys(manifest).length} álbumes.`);
