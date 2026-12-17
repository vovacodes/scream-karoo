# Website

Astro builds the static site for GitHub Pages at `/scream-karoo/`. Run `npm ci` in this directory with Node 24, then `npm run dev` for local development.

The interface uses shadcn preset [b1VlJH8K](https://ui.shadcn.com/create?preset=b1VlJH8K). Run `npx shadcn preset resolve` to check the configuration. The brand artwork, black background and Karoo video treatment live in `src/styles/branding.css` and the repository's `media` directory.

Edit the installation instructions in `src/pages/index.astro`. The hero and navigation live in `src/components/Site.tsx` and the questions in `src/components/FAQ.tsx`. Update `src/lib/release.ts` for new downloads.

The entire video toggles playback. Test a tap in iPhone Safari or the iOS Simulator, a mouse click, and Enter or Space with the preview focused. Check that pausing holds the current frame and resuming continues from it. With reduced motion enabled, the preview should wait for a tap.

Run `npm run pages` to build and type-check the site. This writes the generated `index.html` and `assets` at the repository root. Review and commit those files with the website changes. GitHub Pages serves the root of `main`.
