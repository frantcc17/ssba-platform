// ESLint 9 (flat config). eslint-config-next 15 aún publica la config en el
// formato antiguo, así que se adapta con FlatCompat.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", ".git-onedrive-backup/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default config;
