import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// Base path: GitHub Pages project sites serve from /<repo-name>/.
// Override at build time with `vite build --base=/your-repo-name/`
// (see .github/workflows/deploy.yml) or leave as "/" for a custom domain.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: "client",
  publicDir: "public",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client/src"),
    },
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
});
