import { fileURLToPath } from "node:url";
import solid from "@solidjs/vite-plugin";
import { fileRoutes } from "filesystem-routing/vite";
import { responsiveImage } from "@responsive-image/vite-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    solid({
      start: true,
      ssr: true,
      extensions: [".tsx"],
    }),
    fileRoutes(),
    responsiveImage(),
  ],
  resolve: {
    alias: {
      "~": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "happy-dom",
    environmentOptions: {
      happyDOM: {
        settings: {
          // Head scripts (Umami) are not fetched in tests.
          handleDisabledFileLoadingAsSuccess: true,
        },
      },
    },
    // Bun's child_process has no channel.unref; the default forks pool dies.
    pool: "threads",
  },
});
