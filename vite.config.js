// Vite setter sammen appen: index.html + src/ blir til dist/ (komprimert, med navn som endres når innholdet endres,
// så nettleseren aldri bruker en gammel versjon). Alt i public/ (service worker, manifest, ikoner) kopieres uendret.
// Relative stier (base "./") så samme bygg virker både på GitHub Pages (/Rundt_meg/) og på den ekte nettsiden.
import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  build: { outDir: "dist", emptyOutDir: true, target: "es2020", sourcemap: true },
});
