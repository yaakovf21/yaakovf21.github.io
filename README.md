# Auto Hustle

Static site for [autohustle.net](https://autohustle.net), published by GitHub Pages from the repository root. `CNAME` stays at the root so the custom domain keeps working. `.nojekyll` is there so Pages serves the built files as-is.

The page you see in production is the built output (`index.html`, `assets/`, `logo-mark.png`, `favicon.ico`, and the other files next to `CNAME`). Source for that build lives in `site/`.

## Rebuild

```bash
cd site
npm install
npm run build
```

`npm run build` prepares the logo, builds the client and a prerendered HTML snapshot, and copies the result to the repository root. Commit those root files with the source. GitHub Pages does not need a build step of its own.

Glass buttons and the sample-statement card use [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, © 2026 Bilal Abdullah Gürşen). The components are copied verbatim into `site/src/components/liquid-glass/`. Fonts are Geist, Cal Sans, and Geist Mono, the same faces that site uses.

`npm run dev` starts a local preview of the source. `npm run preview` serves the production build from `site/dist`.
