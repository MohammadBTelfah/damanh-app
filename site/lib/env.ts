import { z } from "zod";

const link = z
  .string()
  .trim()
  .optional()
  .transform((v) => v || undefined)
  .pipe(z.url({ protocol: /^https$/ }).optional());

const schema = z.object({ APK_URL: link, GITHUB_URL: link, SITE_URL: link });

/** Read per request, so a changed link needs no rebuild. An empty link hides its button. */
export function links() {
  const { APK_URL, GITHUB_URL } = schema.parse(process.env);
  return { apk: APK_URL, github: GITHUB_URL };
}

export function siteUrl() {
  const { SITE_URL } = schema.parse(process.env);
  if (SITE_URL) return SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3200";
}
