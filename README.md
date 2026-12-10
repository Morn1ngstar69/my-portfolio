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

1. Push this project to GitHub.
2. In Vercel, choose **Add New → Project** and import `Morn1ngstar69/my-portfolio`.
3. Vercel will detect Vite. Keep the build command as `npm run build` and the output directory as `dist`.
4. Deploy.

The project is also ready for Netlify:

1. Push this project folder to a GitHub repository.
2. In Netlify, select **Add new site → Import an existing project**.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.
5. Deploy. No base-path change is needed for Netlify or Vercel.

### GitHub Pages

This project includes a repository base path for the supplied GitHub username/repository convention. Build with:

```bash
GITHUB_PAGES=true npm run build
```

The configured GitHub Pages path is for the `my-portfolio` repository.

## Content and assets

- Edit `src/data/portfolio.js` to update profile text, work history, education, projects, publication, skills and organization list.
- The homepage uses exactly one supplied portrait: `public/images/sadman-hero.webp`.
- Supplied organization logos are in `public/logos/`: `jti.webp`, `akij-group.webp`, `aust-cdc.webp`, and `aqua.webp`.
- Replace an image while keeping its filename to preserve the current layout.
- Update the title, description and favicon in `index.html` and `public/brand-mark.svg` if desired.

The organization cards use the labels “Worked with”, “Leadership & community” and “Currently working” based on the details supplied. They do not invent specific project descriptions or client engagements.

## Motion and accessibility

- Scroll reveal uses `IntersectionObserver`.
- A top progress indicator and subtle hero parallax respond to scrolling.
- Project artwork uses CSS motion and hover transitions.
- `prefers-reduced-motion` disables or simplifies movement.
- Navigation collapses into an accessible mobile menu.
- The site uses semantic sections, alt text, keyboard-visible focus styling and responsive typography.
