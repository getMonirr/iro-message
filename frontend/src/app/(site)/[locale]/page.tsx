import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { asLocale } from "@/lib/localize";
import { buildMetadata } from "@/lib/metadata";
import { getPage, getSettings } from "@/services/contentService";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const [page, settings] = await Promise.all([getPage("home"), getSettings()]);
  return page ? buildMetadata(page, settings, asLocale(locale), "") : {};
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const page = await getPage("home");
  if (!page) notFound();
  return <SectionRenderer sections={page.sections} locale={asLocale(locale)} />;
}
