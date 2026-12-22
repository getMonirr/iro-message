import { ProgramDetailPage } from "@/components/pages/ProgramDetailPage";
import { asLocale, tx } from "@/lib/localize";
import { getProgramBySlug, getSettings } from "@/services/contentService";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const [program, settings] = await Promise.all([
    getProgramBySlug(slug),
    getSettings(),
  ]);
  if (!program) return {};

  return {
    title: `${tx(program.title, locale)} | ${tx(settings.orgName, locale)}`,
    description: tx(program.excerpt, locale),
    alternates: { canonical: `/${locale}/programs/${program.slug}` },
    openGraph: { images: [program.image] },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const program = await getProgramBySlug(slug);
  if (!program) notFound();

  return <ProgramDetailPage program={program} locale={asLocale(rawLocale)} />;
}
