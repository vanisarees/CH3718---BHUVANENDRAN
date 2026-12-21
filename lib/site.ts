/**
 * Public URL of the site, used for metadata, the sitemap and robots.txt.
 *
 * 1. NEXT_PUBLIC_SITE_URL, if set (use this once a custom domain is live).
 * 2. On Vercel, the project's production domain (a system environment variable).
 * 3. Local development fallback.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
