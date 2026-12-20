import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        index: resolve(projectRoot, "index.html"),
        privacy: resolve(projectRoot, "privacy.html"),
        terms: resolve(projectRoot, "terms.html"),
      },
    },
  },
});
