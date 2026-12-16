import { copyFileSync, cpSync, existsSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs"

// Only replace the generated site. The release files, media and screenshots are independent.
const files = readdirSync("dist/assets")
if (existsSync("../assets")) {
  for (const file of readdirSync("../assets")) {
    if (!files.includes(file) && /\.[\w-]{8}\.(css|js|woff2)$/.test(file)) {
      unlinkSync("../assets/" + file)
    }
  }
}
cpSync("dist/assets", "../assets", { recursive: true })
copyFileSync("dist/index.html", "../index.html")
const licenses = [
  "node_modules/@fontsource-variable/instrument-sans/LICENSE",
  "node_modules/shadcn/LICENSE.md",
  "dist/licenses.md",
]
writeFileSync("../assets/licenses.txt", licenses.map(path => readFileSync(path, "utf8")).join("\n\n"))
