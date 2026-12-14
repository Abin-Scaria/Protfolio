# Abin Scaria | Midnight Studio

A software developer portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS. The home page presents the work as one scrollable story. Seven standalone pages offer direct links to each topic.

## Run locally

Use Node.js 24 and npm with the supplied lockfile. The project was tested with Node.js 24.14 and npm 11.9. Install dependencies with `npm ci`. Run the asset check before starting the local preview.

```sh
npm run check:assets
npm run dev
```

Open [the development site](http://127.0.0.1:3000). Start on another port with `npm run dev -- --port 3148`. The development and production scripts bind to the loopback interface by default.

## Routes and content

| URL | Content | Implementation |
| --- | --- | --- |
| `/` | Hero and all sections | `app/page.tsx` |
| `/work` | Cafe-Q and Washify details with source links | `app/projects.tsx` |
| `/experience` | Internship and contributions | `app/experience/section.tsx` |
| `/about` | Profile and résumé | `app/about/section.tsx` |
| `/skills` | Filterable technology groups | `app/skills/skill-groups.tsx` |
| `/education` | Studies and institutions | `app/education/section.tsx` |
| `/certifications` | Certificates and issuer links | `app/certifications/section.tsx` |
| `/contact` | Email and professional profiles | `app/contact/section.tsx` |

Shared section components select the appropriate heading level for their context. The navigation uses section anchors on the home page and route links elsewhere. `app/section-reveals.tsx` handles viewport entry and pointer input. CSS controls motion and honors reduced-motion settings. The hero has a pause control. Documents open in a native dialog with links to their public PDFs.

## Public documents

The site uses the portrait at `public/portrait.jpeg` and a public résumé and eight certificate copies in `public/documents/`. Each PDF has a matching PNG in `public/documents/previews/`. The viewer, direct PDF link and download use the same public edition. Certificate names, dates, results and issuer verification links are preserved. The issuer may display additional information on its own verification page.

Keep private originals and draft previews outside the repository and the public directory. Every file in `public/` can be requested directly when deployed, regardless of Git exclusions or indexing headers. Before changing a document, review its text, metadata, embedded objects and links. Generate the preview from the reviewed PDF. Check both copies visually, then update their SHA-256 values in `scripts/public-assets.json` after review.

The production build runs `npm run check:assets` first. It checks the required files and the reviewed asset hashes and rejects unexpected document files. It cannot assess whether the content itself is safe to publish.

## Production checks

Stop the local development server if using the same port, or choose a separate port for the preview.

```sh
npm run check:assets
npm run lint
npm run typecheck
npm run build
npm start
```

Use `npm audit` to recheck the locked dependencies against the registry. Review advisories and compatibility before updating.

Test the eight routes, mobile menu, keyboard focus, document zoom and downloads, project anchors, contact links, and an unknown route. Confirm the 404 page returns HTTP 404. Run Lighthouse in a clean browser against the production server on desktop and mobile. Lab scores are sensitive to machine load. Field responsiveness requires representative visitor data.

## Search, sharing and hosting

`app/site.ts` is the shared source for page metadata, public profile links and structured data. `public/midnight-social.png` is the 1200 × 630 sharing image. The site includes `/sitemap.xml`, `/robots.txt` and `/icon.svg`.

Set `SITE_URL` to the approved HTTPS origin at build time. Supply just the origin, without credentials, path, query or fragment. If it is unset, the site uses [Vercel’s production domain variable](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_project_production_url). Without either value, canonical links are omitted and local sitemap and sharing URLs use `http://localhost:3000`. Rebuild after a domain change. Vercel previews request no indexing.

For a future approved Vercel setup, use the repository root, the Next.js preset, Node.js 24.x, the lockfile and the default output directory. Use `npm run build` for the release build. Verify the production origin, all eight sitemap entries, canonical and sharing URLs, document access and headers before making the site public.

No database, tracking script, third-party font service or account key is required. Keep environment files, editor state, audit artifacts, credentials and hosting metadata out of source control. Review the intended Git file list before any push. The icon sprite’s license is in `public/lucide-LICENSE.txt`.
