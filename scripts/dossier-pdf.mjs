/**
 * Genera public/docs/ssba-dossier-patrocinio.pdf a partir de la página /dossier,
 * imprimiéndola con Chrome o Edge en modo headless (sin dependencias extra).
 *
 *   npm run dossier:pdf                                   → desde la web publicada
 *   npm run dossier:pdf -- http://localhost:3000/dossier  → desde local
 *
 * Usa la web publicada para que las cifras (universidades, provincias) sean
 * las reales de producción. Ruta del navegador: variable CHROME_PATH si hace falta.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "public/docs/ssba-dossier-patrocinio.pdf");
const url =
  process.argv[2] ?? "https://www.spanish-students-blockchain-association.com/dossier";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No encuentro Chrome ni Edge. Indica la ruta con la variable CHROME_PATH.");
  process.exit(1);
}

mkdirSync(dirname(out), { recursive: true });
console.log(`Imprimiendo ${url}\n  con ${browser}`);

execFileSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--hide-scrollbars",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    // Tiempo para que carguen fuentes e imágenes antes de imprimir.
    "--virtual-time-budget=15000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "inherit" },
);

if (!existsSync(out)) {
  console.error("El navegador no ha generado el PDF.");
  process.exit(1);
}
console.log(`PDF listo: ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
