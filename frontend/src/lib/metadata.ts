import type { Metadata } from "next";
import { tx } from "@/lib/localize";
import type { Locale, Page, SiteSettings } from "@/types/content";

export function buildMetadata(page: Page, settings: SiteSettings, locale: Locale, path: string): Metadata {
  const site = tx(settings.seo.siteTitle, locale);
  const title = page.slug === "home" ? site : `${tx(page.seo.title, locale)} | ${settings.orgShortName}`;
  return {
    title,
    description: tx(page.seo.description, locale) || tx(settings.seo.description, locale),
    alternates: { languages: { en: `/en${path}`, bn: `/bn${path}` } },
    openGraph: { title, images: [page.seo.image ?? settings.seo.ogImage] },
  };
}
