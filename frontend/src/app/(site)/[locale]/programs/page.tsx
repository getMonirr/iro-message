import type { Metadata } from "next";
import { CollectionPage } from "@/components/pages/CollectionPage";
import { asLocale } from "@/lib/localize";
import { buildMetadata } from "@/lib/metadata";
import { getPage, getSettings } from "@/services/contentService";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const [page, settings] = await Promise.all([getPage("programs"), getSettings()]);
  return page ? buildMetadata(page, settings, asLocale(locale), "/programs") : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <CollectionPage kind="programs" locale={asLocale(locale)} />;
}
