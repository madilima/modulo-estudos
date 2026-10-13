import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// base relativa: o site funciona tanto na raiz de um domínio quanto em
// subpasta (GitHub Pages), sem precisar de ajuste.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
})
