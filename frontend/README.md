# Frontend

Static site for https://mburnsdev.com, built with [Astro](https://astro.build). Every page is plain HTML and CSS with system fonts; the only JavaScript is the small photo viewer script on the Photography page.

## Scripts
Run from this folder after `npm install`:

* `npm run dev`: dev server with hot reload at http://localhost:4321 (proxies `/photos/*` to the live site so photos show locally)
* `npm run lint`: ESLint (`eslint.config.js`, including `.astro` files); fails on any warning
* `npm run build`: static build into `build/`, one `<page>/index.html` per page plus `404.html`
* `npm run preview`: serves `build/` locally to check a build
* `npm run deploy`: builds, syncs `build/_astro/` (hashed files, cached for a year) and then all of `build/` to the `mburnsdev.com` S3 bucket, and invalidates CloudFront (needs AWS credentials)

## Layout
* `src/pages/`: one `.astro` file per page; the file name is the URL (`skills.astro` is `/skills`)
* `src/layouts/Layout.astro`: shared `<head>`, masthead, navigation (a `<details>` menu on phones, no script) and footer
* `src/styles/global.css`: the Editorial theme (colours, type, shared pieces such as section headings and buttons)
* `src/data/`: content used by the pages: `skills.js` (Skills page and Resume skills), `resume.js` (Resume page), `site.js` (links, home page figures, projects, featured photos), `photoAlt.js` (alt text per photo; add a line when you upload new ones)
* The Photography page writes the photo list into its HTML at build time, so redeploy after adding or removing photos. `@astrojs/sitemap` generates `sitemap-index.xml`
* `src/resources/Matthew_Burns_Resume.pdf`: imported by the Resume page, so the build ships it with a hashed name under `_astro/`
* `public/`: copied as-is to the build root (favicon, icons, `manifest.json`, `robots.txt`)
* `resume/`: HTML source of the resume PDF; `resume/build-pdf.sh` regenerates the PDF with headless Chrome. Keep it in step with `src/data/resume.js`
