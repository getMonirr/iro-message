import type { Metadata } from "next";
import { PostListPage } from "@/components/pages/PostListPage";
import { asLocale } from "@/lib/localize";
import { buildMetadata } from "@/lib/metadata";
import { getPage, getSettings } from "@/services/contentService";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const [page, settings] = await Promise.all([getPage("news"), getSettings()]);
  return page ? buildMetadata(page, settings, asLocale(locale), "/news") : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <PostListPage type="news" locale={asLocale(locale)} />;
}
