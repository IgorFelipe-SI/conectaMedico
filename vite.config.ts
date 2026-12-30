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
        cadastro: resolve(import.meta.dirname, "frontend/cadastro.html"),
        consultar: resolve(import.meta.dirname, "frontend/consultar.html"),
        agendamentos: resolve(import.meta.dirname, "frontend/agendamentos.html"),
        comentarios: resolve(import.meta.dirname, "frontend/comentarios.html"),
      },
    },
    outDir: "../dist",
    emptyOutDir: true,
  },
});
