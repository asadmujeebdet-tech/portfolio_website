// Vercel sets VERCEL_PROJECT_PRODUCTION_URL automatically, so no environment variable needs to be added by hand.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
