import { defineConfig } from "vite";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "frontend",
  publicDir: "../_Imagens",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "frontend/index.html"),
        faleConosco: resolve(import.meta.dirname, "frontend/FaleConosco.html"),
      },
    },
    outDir: "../dist",
    emptyOutDir: true,
  },
});
