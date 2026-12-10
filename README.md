# SADMAN — Personal Portfolio

A full-width editorial portfolio for Sadman Bin Rashid, built with React 19, Vite and plain CSS. The visual system uses black, electric lime and signal red, with responsive layouts and motion designed around scroll.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy (recommended: Vercel)

1. Import `Morn1ngstar69/my-portfolio` into Vercel, or push to `main` if the project is already connected.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. The included `vercel.json` contains the Vite build and single-page app rewrite settings.

The project can also be deployed to Netlify with the same build command and publish directory.

### GitHub Pages

This project includes the `/my-portfolio/` base path for GitHub Pages. Build with:

```bash
GITHUB_PAGES=true npm run build
```

If your repository name changes, update the `base` value in `vite.config.js` to match it.

## Content and assets

- Edit `src/data/portfolio.js` to update profile text, work history, education, projects, publication, skills and organization list.
- The single-page site sitemap is in `public/sitemap.xml`; `public/robots.txt` points crawlers to it.
- The homepage uses one supplied portrait (`public/images/sadman-hero.webp`) and six representative travel destination photos in `public/images/travel-*.jpg`. Replace these with personal trip photos whenever available.
- Organization logos are in `public/logos/`: `jti.webp`, `akij-group.webp`, `aust-cdc.webp`, `aqua.webp`, and `ieom-society.png`.
- Replace an image while keeping its filename to preserve the current layout.
- Update the title, description and favicon in `index.html` and `public/brand-mark.svg` if desired.

The organization cards identify brand collaborations, leadership and community work, the IEOM Society Batch Ambassador role, and the current workplace.

## Motion and accessibility

- Scroll reveal uses `IntersectionObserver`.
- A top progress indicator and subtle hero parallax respond to scrolling.
- Project artwork uses CSS motion and hover transitions.
- `prefers-reduced-motion` disables or simplifies movement.
- Navigation collapses into an accessible mobile menu.
- The site uses semantic sections, alt text, keyboard-visible focus styling and responsive typography.


## Visual direction update

The current visual direction combines two reference-led ideas without copying either site:
- **Samsy.ninja:** dark experimental portfolio atmosphere, graphic line movement, oversized type and transitions that make navigation feel spatial.
- **Neos Consulting concept:** clearer section hierarchy, proof-point strip, structured experience and service/capability presentation, and more deliberate information flow.

The portfolio keeps its own black / neon-lime / signal-red identity. The motion uses native CSS and the existing IntersectionObserver reveal component; no additional animation dependency was added. Native scrolling remains in place for accessibility and reliability.
