import { cpSync } from "node:fs"

// The GitHub Pages media URLs are also shared outside the website.
cpSync("../media", "public/media", { recursive: true })
