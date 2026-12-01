# GitHub Pages

The GitHub Actions Pages workflow in `.github/workflows/deploy.yml` installs the lockfile, builds the site with Vite, and uploads `dist/`. It runs on a push to `main` or when manually dispatched. GitHub Pages uses **GitHub Actions** as its publishing source.

The site lives at the root of the user Pages domain. Application routes use hashes, so links such as `/#/projects/weightless` open directly and survive a refresh on static hosting. The standalone `404.html` supports older paths.

Validate the production output locally with `npm ci`, `npm run typecheck`, `npm run build`, and `npm run preview`. Open the local URL shown by Vite.
