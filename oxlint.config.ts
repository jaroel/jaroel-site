import { defineConfig } from "oxlint";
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
    "typescript/no-floating-promises": "error",
    "typescript/no-misused-promises": "error",
    "solid/components-return-once": "warn",
    "solid/event-handlers": "error",
    "solid/imports": "warn",
    "solid/jsx-no-duplicate-props": "error",
    "solid/jsx-no-script-url": "error",
    "solid/jsx-no-undef": "error",
    "solid/jsx-uses-vars": "error",
    "solid/no-accessor-as-prop": "error",
    "solid/no-boolean-enumerated-attribute": "error",
    "solid/no-browser-globals-in-server-function": "error",
    "solid/no-destructure": "error",
    "solid/no-innerhtml": "error",
    "solid/no-invalid-server-capture": "error",
    "solid/no-react-specific-props": "error",
    "solid/no-single-arg-create-effect": "error",
    "solid/no-store-mutation-outside-setter": "error",
    "solid/no-unknown-namespaces": "error",
    "solid/no-unused-signal": "warn",
    "solid/no-write-in-pure-computation": "error",
    "solid/prefer-for": "error",
    "solid/prefer-show": "off",
    "solid/removed-api": "error",
    "solid/require-async-server-function": "error",
    "solid/self-closing-comp": "warn",
    "solid/style-prop": "warn",
    "solid/valid-use-server": "error",
  },
});
