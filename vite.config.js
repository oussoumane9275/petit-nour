import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "www", emptyOutDir: true },
  server: { fs: { allow: [path.resolve(here, "..")] } },
  preview: { allowedHosts: true },
});
