import type { Metadata } from "next";
import { PostDetailPage } from "@/components/pages/PostDetailPage";
import { asLocale, tx } from "@/lib/localize";
import { getPostBySlug } from "@/services/contentService";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug("blog", slug);
  if (!post) return {};
  return { title: tx(post.title, asLocale(locale)), description: tx(post.excerpt, asLocale(locale)) };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  return <PostDetailPage type="blog" slug={slug} locale={asLocale(locale)} />;
}
