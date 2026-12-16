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
  test: {
    environment: "happy-dom",
  },
});
