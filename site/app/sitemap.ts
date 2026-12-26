import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteUrl()).href;
  const languages = { ar: url("/"), en: url("/en") };
  return [
    { url: languages.ar, alternates: { languages } },
    { url: languages.en, alternates: { languages } },
  ];
}
