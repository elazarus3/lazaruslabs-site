# lazaruslabs.app — Clicksy marketing site

Static site for **Clicksy™**, the GLP-1 dose-splitting and savings tracker.

| Page | Purpose |
| --- | --- |
| `index.html` | Landing page |
| `pricing.html` | Pricing hub — every medication, its source, and how patients pay |
| `privacy.html` | Privacy policy |
| `delete-my-data.html` | Data-deletion instructions — required by Google Play's Data safety section and linked from the store listing |
| `assets/` | Clicksy brand marks |

## Deploy

For Cloudflare Workers Builds, connect `main` from this repository. Set the build
command to `node scripts/build-static.mjs` and deploy with `npx wrangler@4.169.0 deploy`.
The build copies public HTML and assets to `dist/`. No Worker script runs for page
requests. Associate the production web hostnames in Cloudflare at cutover.

The existing Vercel configuration remains available during verification and rollback.

Production URL: <https://lazaruslabs.app>

## Editing prices

Every figure in `pricing.html` carries its source and the date it was verified.
When you update a price, update the source **and** the "verified" date with it.

## Note

`support@lazaruslabs.app` is the single contact address for the site. It is routed by
Cloudflare Email Routing to a real inbox.
