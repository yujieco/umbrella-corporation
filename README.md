# Umbrella Corporation Archive

An unofficial React fan site set in Raccoon City on September 24, 1998. The public portal and fictional personnel archive share an English and Simplified Chinese interface. Visuals are rendered locally with SVG, CSS, and Canvas.

## Run locally

Use Bun 1.4.5 and Node.js 22.12 or later for Vite.

```sh
bun install --frozen-lockfile
bun run dev
bun run build
bun run preview
```

Open **Staff Portal** or click the logo five times to access the demo. Enter `OSP-1968` or `BIRKIN-G`, or use the demo override. Clearance is a client-side story interaction. The mock application stays in the browser.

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
