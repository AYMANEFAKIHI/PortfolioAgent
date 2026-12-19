// Canonical origin used for canonical URLs, sitemap and structured data.
// Override with NEXT_PUBLIC_SITE_URL; production falls back to the real domain (never a *.vercel.app preview).
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production" ? "https://www.aymanefakihi.com" : "http://localhost:3000")
).replace(/\/$/, "");
