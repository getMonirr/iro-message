import { EventDetailPage } from "@/components/pages/EventDetailPage";
import { asLocale, tx } from "@/lib/localize";
import { getEventBySlug } from "@/services/contentService";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  const locale = asLocale(rawLocale);
  return {
    title: tx(event.title, locale),
    description: tx(event.excerpt, locale),
  };
}

export default async function Page({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  return <EventDetailPage event={event} locale={asLocale(rawLocale)} />;
}
