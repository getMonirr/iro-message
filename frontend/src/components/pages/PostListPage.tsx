import { getTranslations } from "next-intl/server";
import { Container } from "@/components/brand/Container";
import { PostCard } from "@/components/cards/PostCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { PostSidebar } from "@/components/pages/PostSidebar";
import { dayAndMonth, tx } from "@/lib/localize";
import { getPage, listPosts } from "@/services/contentService";
import type { Locale, PostType } from "@/types/content";
import { notFound } from "next/navigation";

export async function PostListPage({ type, locale }: { type: PostType; locale: Locale }) {
  const [page, posts, t, th] = await Promise.all([
    getPage(type),
    listPosts({ type }),
    getTranslations({ locale, namespace: "Common" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);
  if (!page) notFound();
  return (
    <>
      <PageHeader title={tx(page.title, locale)} crumbs={[{ label: th("home"), href: "/" }, { label: tx(page.title, locale) }]} />
      <section className="section-y bg-background">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {posts.length ? (
              <ul className="grid gap-6 sm:grid-cols-2">
                {posts.map((p) => {
                  const { day, month } = dayAndMonth(p.publishedAt, locale);
                  return (
                    <li key={p.id}>
                      <PostCard
                        title={tx(p.title, locale)}
                        excerpt={tx(p.excerpt, locale)}
                        image={p.coverImage}
                        href={`/${p.type}/${p.slug}`}
                        category={tx(p.category, locale)}
                        author={p.author}
                        day={day}
                        month={month}
                        readMore={t("readMore")}
                      />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-muted-foreground">{t("empty")}</p>
            )}
          </div>
          <PostSidebar type={type} locale={locale} />
        </Container>
      </section>
    </>
  );
}
