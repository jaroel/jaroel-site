import { fileRoutes } from "filesystem-routing/vite";
import solid from "@solidjs/vite-plugin";
import { nitro } from "nitro/vite";
import { responsiveImage } from "@responsive-image/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    solid({
      start: true,
      ssr: true,
      extensions: [".tsx"],
    }),
    tailwindcss(),
    fileRoutes(),
    responsiveImage(),
    nitro({
      serverEntry: false,
      preset: "bun",
      serverDir: "./server",
      serveStatic: "inline",
      prerender: { routes: ["/", "/resume", "/secret"] },
      compressPublicAssets: { gzip: true, brotli: true },
    }),
  ],
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    reportCompressedSize: false,
    target: "esnext",
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            // Fold tiny shared modules into the common Solid chunk so pages
            // preload one fewer JS file instead of 100-byte chunks.
            codeSplitting: {
              groups: [
                {
                  name: "web",
                  test(id) {
                    return (
                      id.includes("/src/counter-state.ts") ||
                      id.includes("@solidjs/meta")
                    );
                  },
                },
              ],
            },
          },
        },
      },
    },
  },
  test: {
    environment: "happy-dom",
  },
});
