import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  site: "https://vovacodes.github.io",
  base: "/scream-karoo/",
  integrations: [react()],
  vite: { plugins: [tailwindcss()], build: { license: { fileName: "licenses.md" } } },
  build: { assets: "assets" },
})
