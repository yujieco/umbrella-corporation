# Umbrella Corporation

An unofficial React fan site imagining Umbrella Corporation as a present-day pharmaceutical company. The bilingual public site, searchable disclosures, and staff workspace show the same company at three levels of access.

## Run locally

Use Bun 1.4.5 and Node.js 22.12 or later for Vite.

```sh
bun install --frozen-lockfile
bun run dev
bun run build
bun run preview
```

Open **Staff Portal** to enter the browser-only workspace demo. The disclosures and product concerns are fictional. Demo actions stay in the browser.

The homepage photograph was taken by Mike Walters at the Walter Reed Army Institute of Research Pilot Bioproduction Facility. The U.S. Army photo is catalogued by DVIDS as image 6643914.

## Deploy to Cloudflare Pages

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Build output directory | `dist` |
| Build variable | `BUN_VERSION=1.4.5` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=1` |

For a direct upload, build locally and upload the contents of `dist`.
