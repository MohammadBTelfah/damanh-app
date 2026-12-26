import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { content, isLang } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export const viewport: Viewport = { themeColor: "#141415", colorScheme: "dark" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = content[lang];
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: t.meta.ogAlt };
  return {
    metadataBase: new URL(siteUrl()),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: t.path, languages: { ar: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website",
      url: t.path,
      siteName: t.brand,
      title: t.meta.title,
      description: t.meta.description,
      locale: lang === "ar" ? "ar_JO" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [image] },
  };
}

export default async function RootLayout({ children, params }: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={content[lang].dir}>
      <body>{children}</body>
    </html>
  );
}
