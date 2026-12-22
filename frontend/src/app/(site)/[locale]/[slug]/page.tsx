import { PageHeader } from "@/components/layout/PageHeader";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { asLocale, tx } from "@/lib/localize";
import { buildMetadata } from "@/lib/metadata";
import { getPage, getSettings } from "@/services/contentService";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

// Generic CMS page (about, contact, and any page the admin adds).
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const [page, settings] = await Promise.all([getPage(slug), getSettings()]);
  return page
    ? buildMetadata(page, settings, asLocale(locale), `/${slug}`)
    : {};
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = asLocale(raw);
  const page = await getPage(slug);
  if (!page || slug === "home") notFound();
  const th = await getTranslations({ locale, namespace: "Header" });
  return (
    <>
      <PageHeader
        title={tx(page.title, locale)}
        crumbs={[
          { label: th("home"), href: "/" },
          { label: tx(page.title, locale) },
        ]}
      />
      <SectionRenderer sections={page.sections} locale={locale} />
    </>
  );
}
