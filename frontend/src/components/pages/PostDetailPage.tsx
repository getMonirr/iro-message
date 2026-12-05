import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { PostSidebar } from "@/components/pages/PostSidebar";
import { formatDate, tx } from "@/lib/localize";
import { getPage, getPostBySlug } from "@/services/contentService";
import type { Locale, PostType } from "@/types/content";

export async function PostDetailPage({ type, slug, locale }: { type: PostType; slug: string; locale: Locale }) {
  const [post, listing, t, th] = await Promise.all([
    getPostBySlug(type, slug),
    getPage(type),
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);
  if (!post || !listing) notFound();
  const paragraphs = tx(post.content, locale).split(/\n{2,}/);
  return (
    <>
      <PageHeader
        title={tx(post.title, locale)}
        crumbs={[{ label: th("home"), href: "/" }, { label: tx(listing.title, locale), href: `/${type}` }, { label: tx(post.title, locale) }]}
      />
      <section className="section-y bg-background">
        <Container className="grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl bg-secondary">
              <Image src={post.coverImage} alt="" fill priority sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
            <p className="mb-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="font-bold text-gold-deep">{tx(post.category, locale)}</span>
              <span>{formatDate(post.publishedAt, locale)}</span>
              <span>
                {t("by")} {post.author}
              </span>
            </p>
            <div className="flex max-w-prose flex-col gap-5 text-lg">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
          <PostSidebar type={type} locale={locale} />
        </Container>
      </section>
    </>
  );
}
