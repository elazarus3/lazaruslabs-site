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

Cloudflare Workers Builds deploys the `main` branch to `clicksy-site`. It builds with
`node scripts/build-static.mjs` and deploys with `npx --yes wrangler@4.169.0 deploy`.
The build copies public HTML and assets to `dist/`.

The production URL is <https://www.lazaruslabs.app>. Both hostnames are configured
as Worker custom domains in Cloudflare. The zone's `Clicksy apex to www` redirect
preserves the path and query string.

Vercel automatic Git deployments are disabled for this repository. For a DNS
rollback, the prior CNAME values are saved as `vercel-rollback-apex` and
`vercel-rollback-www` in the Cloudflare zone. Both were DNS-only with Auto TTL.

## Editing prices

Every figure in `pricing.html` carries its source and the date it was verified.
When you update a price, update the source **and** the "verified" date with it.

## Note

`support@lazaruslabs.app` is the single contact address for the site. It is routed by
Cloudflare Email Routing to a real inbox.
