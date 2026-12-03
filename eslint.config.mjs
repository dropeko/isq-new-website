// ESLint no formato de configuração "flat" — o Next.js 16 removeu o next lint.
// Mantém as mesmas regras de antes (core-web-vitals do Next.js).
import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextCoreWebVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Skills do projeto: código de terceiros, fixado no skills-lock.json.
    ".agents/**",
    ".claude/**",
  ]),
]);
