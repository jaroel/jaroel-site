import { defineConfig } from "oxlint";
import solidV2 from "eslint-plugin-solid/configs/v2-strict";
import tailwindcss from "oxlint-tailwindcss/config";

export default defineConfig({
  plugins: ["eslint", "import", "oxc", "typescript", "unicorn", "vitest"],
  options: {
    typeAware: true,
    typeCheck: true,
  },
  jsPlugins: ["eslint-plugin-solid"],
  env: {
    browser: true,
    es2026: true,
  },
  extends: [tailwindcss()],
  settings: {
    solid: {
      version: 2,
    },
    tailwindcss: {
      entryPoint: "src/app.css",
      variablePatterns: ["^(item|link)$"],
    },
  },
  rules: {
    ...solidV2.rules,
    "typescript/no-floating-promises": "error",
    "typescript/no-misused-promises": "error",
  },
});
