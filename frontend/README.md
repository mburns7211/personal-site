# Frontend

React app for https://mburnsdev.com, built with [Vite](https://vite.dev), MUI and React Router.

## Scripts
Run from this folder after `npm install`:

* `npm run dev`: dev server with hot reload at http://localhost:5173
* `npm run lint`: ESLint (`eslint.config.js`); fails on any warning
* `npm run build`: production build into `build/` (no source maps)
* `npm run preview`: serves `build/` locally at http://localhost:4173 to check a build
* `npm run deploy`: builds, syncs `build/` to the `mburnsdev.com` S3 bucket and invalidates CloudFront (needs AWS credentials)

## Layout
* `index.html`: page template (title, meta tags, favicon, manifest); Vite injects the bundle
* `public/`: copied as-is to the build root (favicon, icons, `manifest.json`, `robots.txt`)
* `src/`: app code; `index.jsx` is the entry point, pages are in `src/pages/`, shared pieces in `src/components/`, the MUI theme in `theme.js`
* `src/resources/Matthew_Burns_Resume.pdf`: imported by the Resume page, so the build ships it with a hashed name under `assets/`
* `resume/`: HTML source of the resume PDF; `resume/build-pdf.sh` regenerates the PDF with headless Chrome
